package com.thirtyatrpr.app

import android.graphics.BitmapFactory
import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.widget.Toast
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.net.URL
import java.security.MessageDigest
import kotlin.concurrent.thread

private const val SITE = "https://thirtyatrpr.web.app/"
private const val JOB = 31
private const val LOOK = 32
data class Update(val code: Int, val name: String, val sha: String, val news: String)

/** Our site says which version is the newest: /app/latest.json, written by android/release.sh. A test build can be pointed elsewhere. */
fun lookForUpdate(act: MainActivity, say: (String) -> Unit = {}) = if (BuildConfig.SEM1) say("This is the Semester 1 copy for debugging. It doesn't update itself.") else thread {
    if (BuildConfig.TEST) act.intent.getStringExtra("newest")?.let { Updater.kept(act).edit().putString("from", it).commit() }
    runCatching {
        val u = Updater.newest(act)
        act.runOnUiThread { if (u.code > BuildConfig.VERSION_CODE) { act.update = u; act.wantUpdate++; say(if (Updater.ready(act, u)) "Version ${u.name} is ready" else "Getting version ${u.name}") } else say("You have the newest version") }
    }.onFailure { e -> act.runOnUiThread { say(if (e is java.io.FileNotFoundException) "You have the newest version" else "Couldn't check. Try again when you're online.") } }
}

/**
 * The app updates itself. The page, which is signed in, fetches the file in slices and hands them over; the file must be exactly the one the site announces, and Android
 * only takes it if it is signed with our key. It goes in once the app has been left, so nobody is thrown out of it. Android 12 and newer do that without asking again;
 * older ones show their own question, so there it waits for a press.
 */
object Updater {
    fun newest(c: Context): Update {
        val h = URL((if (BuildConfig.TEST) kept(c).getString("from", null) else null) ?: (SITE + "app/latest.json")).openConnection(); h.connectTimeout = 8000; h.readTimeout = 8000; h.useCaches = false
        val o = JSONObject(h.inputStream.bufferedReader().readText()); return Update(o.getInt("code"), o.getString("name"), o.getString("sha"), o.optString("news"))
    }
    /** Looks for a new version a few times a day, the app open or not. */
    fun watch(c: Context) { if (BuildConfig.SEM1) return; val js = c.getSystemService(JobScheduler::class.java); if (js.getPendingJob(LOOK) == null) js.schedule(JobInfo.Builder(LOOK, ComponentName(c, Fetcher::class.java)).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(6 * 3_600_000L).setPersisted(true).build()) }
    private fun note(c: Context, title: String, words: String) {
        val nm = c.getSystemService(NotificationManager::class.java); if (!nm.areNotificationsEnabled()) return
        nm.notify(9, Notices.build(c, "updates", title, words, "timetable", null, Sign("App update", title, words, "thumb", BitmapFactory.decodeResource(c.resources, R.drawable.at_day_sab), Sign.GREEN)).setContentIntent(PendingIntent.getActivity(c, 9, Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)).build())
    }
    /** Fetched with the app closed: it goes in now, or a note says it is waiting, once for each version. */
    fun arrived(c: Context, u: Update) {
        if (MainActivity.seen || !waiting(c)) return; if (allowed(c) && byItself(c)) return later(c, 5_000)
        if (kept(c).getInt("told", 0) != u.code) { kept(c).edit().putInt("told", u.code).apply(); note(c, "Version ${u.name} is ready", "Tap, then press Update") }
    }
    fun kept(c: Context) = c.getSharedPreferences("update", Context.MODE_PRIVATE)
    private fun file(c: Context) = File(c.filesDir, "update.apk")
    fun ready(c: Context, u: Update) = kept(c).getString("sha", "") == u.sha && file(c).exists()
    private fun waiting(c: Context) = file(c).exists() && kept(c).getInt("code", 0) > BuildConfig.VERSION_CODE
    /** Android's one-time yes to this app installing its own updates. */
    fun allowed(c: Context) = c.packageManager.canRequestPackageInstalls()
    fun byItself(c: Context) = Build.VERSION.SDK_INT >= 31 && !kept(c).getBoolean("asks", false)
    fun tidy(c: Context) { if (file(c).exists() && !waiting(c)) { file(c).delete(); kept(c).edit().remove("sha").remove("code").remove("name").remove("asks").apply() } }

    private var got = ByteArrayOutputStream(); private var next = 0
    /** One slice from the page. True when the whole file is here and is the right one. */
    @Synchronized fun take(c: Context, u: Update, sha: String, i: Int, b: ByteArray, last: Boolean): Boolean {
        if (i == 0) { got = ByteArrayOutputStream(); next = 0 }; if (i != next || sha != u.sha) return false; next++; got.write(b); if (!last) return false
        val all = got.toByteArray(); got = ByteArrayOutputStream(); if (MessageDigest.getInstance("SHA-256").digest(all).joinToString("") { "%02x".format(it) } != u.sha) return false
        val t = File(c.filesDir, "update.new"); t.writeBytes(all); if (!t.renameTo(file(c))) return false
        kept(c).edit().putString("sha", u.sha).putInt("code", u.code).putString("name", u.name).remove("asks").commit(); return true
    }

    /** Left the app: the new version goes in a little later, if it is still closed. Someone who only looked something up elsewhere comes back to the same screen. */
    fun later(c: Context, wait: Long = 45_000) { if (waiting(c) && allowed(c) && byItself(c)) c.getSystemService(JobScheduler::class.java).schedule(JobInfo.Builder(JOB, ComponentName(c, Updating::class.java)).setMinimumLatency(wait).setOverrideDeadline(600_000).build()) }
    fun notNow(c: Context) = c.getSystemService(JobScheduler::class.java).cancel(JOB)

    /** The Update button. */
    fun start(act: MainActivity) { act.goUpdate = true; if (!allowed(act)) runCatching { kept(act).edit().putLong("go", System.currentTimeMillis()).commit(); act.startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:${act.packageName}")).addFlags(Intent.FLAG_ACTIVITY_NO_HISTORY)) } }
    /** Some phones close an app when they give it this permission: the press still counts afterwards. */
    fun goes(c: Context) = System.currentTimeMillis() - kept(c).getLong("go", 0) < 300_000 && allowed(c)

    fun install(c: Context, pressed: Boolean) {
        if (!waiting(c)) return; val pi = c.packageManager.packageInstaller; pi.mySessions.forEach { runCatching { pi.abandonSession(it.sessionId) } }
        kept(c).edit().putLong("pressed", if (pressed) System.currentTimeMillis() else 0).remove("go").commit()
        val p = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL).apply { setAppPackageName(c.packageName); setSize(file(c).length()); if (Build.VERSION.SDK_INT >= 31) setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED) }
        pi.openSession(pi.createSession(p)).use { s ->
            s.openWrite("app", 0, file(c).length()).use { o -> file(c).inputStream().use { it.copyTo(o) }; s.fsync(o) }
            s.commit(PendingIntent.getBroadcast(c, 9, Intent(c, Installed::class.java), PendingIntent.FLAG_UPDATE_CURRENT or (if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0)).intentSender)
        }
    }

    /** The new version is in. After "Update now" it opens again where Android allows that; otherwise a note brings you back. */
    fun replaced(c: Context) {
        val at = kept(c).getLong("pressed", 0); tidy(c); if (System.currentTimeMillis() - at > 180_000) return
        runCatching { c.startActivity(Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
        note(c, "Updated to ${BuildConfig.VERSION_NAME}", "Tap to open")
    }
}

/** With the app closed: opens the page unseen, without its campus, for as long as it takes to hand over the file. */
class Fetcher : JobService() {
    private var web: WebView? = null; private val main = Handler(Looper.getMainLooper())
    override fun onStartJob(p: JobParameters): Boolean {
        if (MainActivity.seen) return false
        thread {
            val u = runCatching { Updater.newest(this) }.getOrNull()
            main.post { if (u == null || u.code <= BuildConfig.VERSION_CODE) jobFinished(p, false) else if (Updater.ready(this, u)) { Updater.arrived(applicationContext, u); jobFinished(p, false) } else fetch(p, u) }
        }; return true
    }
    @SuppressLint("SetJavaScriptEnabled") private fun fetch(p: JobParameters, u: Update) {
        val end = Runnable { shut(); jobFinished(p, false) }; val w = runCatching { WebView(applicationContext) }.getOrNull() ?: return end.run(); web = w
        w.settings.javaScriptEnabled = true; w.settings.domStorageEnabled = true; w.settings.allowFileAccess = false; w.settings.allowContentAccess = false
        w.addJavascriptInterface(object { @JavascriptInterface fun appPart(sha: String, i: Int, of: Int, b: String) { if (Updater.take(applicationContext, u, sha, i, Base64.decode(b, Base64.DEFAULT), i == of - 1)) main.post { Updater.arrived(applicationContext, u); main.removeCallbacksAndMessages(null); main.post(end) } }
            @JavascriptInterface fun plan(json: String) {}; @JavascriptInterface fun state(json: String) {}; @JavascriptInterface fun screens() = "timetable"; @JavascriptInterface fun picture(k: String, url: String) {} }, "ThirtyApp")
        val page = Alarms.page(this); w.loadUrl(page + (if ('?' in page) "&" else "?") + "plan"); main.postDelayed(end, 90_000)
        fun ask() { web?.evaluateJavascript("window.PHONE&&PHONE.fetchApp?(PHONE.fetchApp(),1):0") { if (it != "1") main.postDelayed(::ask, 1500) } }; main.postDelayed(::ask, 1500)
    }
    private fun shut() { main.removeCallbacksAndMessages(null); web?.destroy(); web = null }
    override fun onStopJob(p: JobParameters): Boolean { shut(); return true }
}

/** Puts the waiting version in while the app is closed. */
class Updating : JobService() {
    override fun onStartJob(p: JobParameters): Boolean {
        if (MainActivity.seen || Looker.busy) { if (!MainActivity.seen) Updater.later(this); return false }
        thread { runCatching { Updater.install(applicationContext, false) }; jobFinished(p, false) }; return true
    }
    override fun onStopJob(p: JobParameters) = false
}

/** What Android says about an install. */
class Installed : BroadcastReceiver() {
    @Suppress("DEPRECATION") override fun onReceive(c: Context, i: Intent) {
        when (i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE)) {
            PackageInstaller.STATUS_PENDING_USER_ACTION -> { Updater.kept(c).edit().putBoolean("asks", true).apply(); if (MainActivity.seen) i.getParcelableExtra<Intent>(Intent.EXTRA_INTENT)?.let { runCatching { c.startActivity(it.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } } }
            PackageInstaller.STATUS_SUCCESS, PackageInstaller.STATUS_FAILURE_ABORTED -> {}
            else -> if (MainActivity.seen) Toast.makeText(c, if (i.getIntExtra(PackageInstaller.EXTRA_STATUS, 0) == PackageInstaller.STATUS_FAILURE_STORAGE) "There isn't enough space for the update." else "The update didn't go in. It will try again.", Toast.LENGTH_LONG).show()
        }
    }
}

/** One press does it all here: Android's one-time question, the download, the install. */
@Composable fun BoxScope.UpdateCard(act: MainActivity, u: Update) {
    act.planned; val yes = Updater.allowed(act); val here = act.gotUpdate == u.sha || remember(u, act.gotUpdate) { Updater.ready(act, u) }; val alone = Updater.byItself(act); val go = act.goUpdate; val look = LocalLook.current
    LaunchedEffect(go, yes, here) { if (!go || !yes) return@LaunchedEffect; if (here) { kotlinx.coroutines.delay(300); thread { runCatching { Updater.install(act.applicationContext, true) } }; kotlinx.coroutines.delay(20_000); act.goUpdate = false } else { act.wantUpdate++; kotlinx.coroutines.delay(60_000); act.goUpdate = false; Toast.makeText(act, "Couldn't download it. Check your connection and try again.", Toast.LENGTH_LONG).show() } }
    Panel(Modifier.align(Alignment.TopCenter).statusBarsPadding().padding(12.dp, 56.dp, 12.dp, 0.dp).fillMaxWidth()) {
        Column(Modifier.padding(16.dp, 13.dp, 16.dp, 16.dp)) {
            Pixel("Version ${u.name} is out", 25.sp); if (u.news.isNotEmpty()) Plain(u.news, 13.5.sp, look.soft, modifier = Modifier.padding(top = 3.dp))
            Plain(if (!yes) "Android asks once: turn on \u201cAllow from this source\u201d, then come back." else if (alone) "It also goes in by itself after you leave the app." else "Android will ask before it goes in.", 13.5.sp, look.soft, modifier = Modifier.padding(top = 6.dp))
            Row(Modifier.fillMaxWidth().padding(top = 12.dp), Arrangement.spacedBy(8.dp)) {
                BlockButton("Later", Modifier.weight(1f), look.trayFrame, size = 18.sp) { act.goUpdate = false; act.update = null }
                BlockButton(if (!go || !yes) "Update" else if (here) "Installing\u2026" else "Downloading ${(act.partUpdate * 100).toInt()}%", Modifier.weight(1f), Grass, Deep, 18.sp) { Updater.start(act) }
            }
        }
    }
}
