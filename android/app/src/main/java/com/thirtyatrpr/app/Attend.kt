package com.thirtyatrpr.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.AlarmManager
import android.app.PendingIntent
import android.app.Service
import android.bluetooth.BluetoothManager
import android.bluetooth.le.AdvertiseCallback
import android.bluetooth.le.AdvertiseData
import android.bluetooth.le.AdvertiseSettings
import android.bluetooth.le.ScanCallback
import android.bluetooth.le.ScanFilter
import android.bluetooth.le.ScanResult
import android.bluetooth.le.ScanSettings
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.ParcelUuid
import android.os.PowerManager
import android.os.SystemClock
import android.util.Log
import org.json.JSONArray
import org.json.JSONObject
import java.security.MessageDigest
import java.security.SecureRandom
import java.util.UUID
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min

/** One class to be at. key is the page's own name for it; at is the building's outline, latitude and longitude in turn. */
class Held(val key: String, val start: Long, val end: Long, val place: String, val room: String, val at: DoubleArray)

/**
 * Marks attendance by itself. Three times in a class the phone looks for one minute whether it is there, in two ways at once:
 *  - its location, against the outline of the building the class is in;
 *  - the phones of classmates who have this app. For that minute each one calls out, over Bluetooth, which class it is in and how sure it is of
 *    being there: 3 when its own location says so, one less than the best it hears when its location can't tell. So the few phones with a
 *    good location vouch for the ones around them, and those for the next.
 * What it calls out is a scrambled class and a number made up anew for every class: no name, no entry number. Nothing is sent to any server.
 */
object Attend {
    val SERVICE: UUID = UUID.fromString("7e6a30d1-7270-4c1a-9d3a-3040a7707230")
    private val WHEN = doubleArrayOf(.2, .5, .8)
    private fun kept(c: Context) = c.getSharedPreferences("attend", Context.MODE_PRIVATE)
    fun on(c: Context) = kept(c).getBoolean("on", false)
    fun on(c: Context, v: Boolean) { kept(c).edit().putBoolean("on", v).apply { if (!v) remove("seen") }.apply(); plan(c); Alarms.watch(c) }

    /** What Android has to allow, in the two steps it insists on. */
    val FIRST = listOfNotNull(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION, if (Build.VERSION.SDK_INT >= 31) Manifest.permission.BLUETOOTH_SCAN else null, if (Build.VERSION.SDK_INT >= 31) Manifest.permission.BLUETOOTH_ADVERTISE else null, if (Build.VERSION.SDK_INT >= 31) Manifest.permission.BLUETOOTH_CONNECT else null)
    val ALWAYS = if (Build.VERSION.SDK_INT >= 29) Manifest.permission.ACCESS_BACKGROUND_LOCATION else null
    fun has(c: Context, p: String?) = p == null || c.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED
    fun allowed(c: Context) = FIRST.all { has(c, it) } && has(c, ALWAYS)
    fun located(c: Context) = c.getSystemService(LocationManager::class.java).let { l -> if (Build.VERSION.SDK_INT >= 28) l.isLocationEnabled else l.isProviderEnabled(LocationManager.GPS_PROVIDER) || l.isProviderEnabled(LocationManager.NETWORK_PROVIDER) }
    fun blue(c: Context) = c.getSystemService(BluetoothManager::class.java)?.adapter?.isEnabled == true
    /** What stands in the way, in words, or nothing. */
    fun trouble(c: Context): String? = when {
        !FIRST.all { has(c, it) } || !has(c, ALWAYS) -> "A permission was taken away, so it can't check. Turn this off and on again"
        !located(c) -> "Location is off on your phone, so it can't check"
        !blue(c) -> "Bluetooth is off, so only your location can tell"
        else -> null
    }

    fun held(c: Context): List<Held> = Alarms.said(c)?.let { o -> val w = o.optJSONObject("where") ?: return@let emptyList()
        o.list("all").filter { it.has("k") }.mapNotNull { x -> val p = w.optJSONObject(x.getString("p")) ?: return@mapNotNull null; val a = p.getJSONArray("at"); Held(x.getString("k"), x.getLong("s"), x.getLong("e"), p.getString("name"), x.getString("where"), DoubleArray(a.length()) { a.getDouble(it) }) } }.orEmpty().sortedBy { it.start }
    private fun times(h: Held) = WHEN.map { h.start + ((h.end - h.start) * it).toLong() }

    private fun ring(c: Context) = PendingIntent.getForegroundService(c, 3, Intent(c, Looker::class.java), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    /** Sets the phone's alarm for the next look. */
    fun plan(c: Context) {
        val am = c.getSystemService(AlarmManager::class.java); am.cancel(ring(c)); if (!on(c) || !allowed(c)) return
        settle(c); val now = System.currentTimeMillis(); val done = decided(c)
        val at = held(c).filter { it.key !in done }.flatMap { times(it) }.filter { it > now + 1000 }.minOrNull() ?: return
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, ring(c)) else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, ring(c))
    }
    /** The class on now that isn't settled yet. */
    fun now(c: Context): Held? { val t = System.currentTimeMillis(); val done = decided(c); return held(c).firstOrNull { t in it.start until it.end && it.key !in done } }

    /* What was seen, class by class: looks that said here (h), looks that said elsewhere (w), the most classmates heard (n), and once it is settled the verdict (v). */
    private fun seen(c: Context) = runCatching { JSONObject(kept(c).getString("seen", "{}")!!) }.getOrDefault(JSONObject())
    private fun save(c: Context, o: JSONObject) = kept(c).edit().putString("seen", o.toString()).commit()
    private fun decided(c: Context): Set<String> { val o = seen(c); return o.keys().asSequence().filter { o.getJSONObject(it).has("v") }.toSet() }
    fun note(c: Context, h: Held, here: Boolean, elsewhere: Boolean, own: Boolean, heard: Int) {
        val all = seen(c); val o = all.optJSONObject(h.key) ?: JSONObject().put("me", Alarms.said(c)?.optString("me")).put("e", h.end).put("place", h.place)
        if (here) o.put("h", o.optInt("h") + 1); if (elsewhere) o.put("w", o.optInt("w") + 1); if (own) o.put("own", true); o.put("n", max(o.optInt("n"), heard))
        if (o.optInt("h") >= 2) o.put("v", "a"); all.put(h.key, o); save(c, all)
    }
    /** Once a class is over: seen there at least once and never elsewhere is there, only elsewhere is a question for you, anything else stays open. It never decides that you missed one. */
    private fun settle(c: Context) {
        val all = seen(c); val now = System.currentTimeMillis(); var new = false
        all.keys().asSequence().toList().forEach { k -> val o = all.getJSONObject(k); if (!o.has("v") && o.getLong("e") <= now) { new = true; o.put("v", if (o.optInt("h") > o.optInt("w")) "a" else if (o.optInt("h") == 0 && o.optInt("w") >= 2) "n" else "?") }; if (o.getLong("e") < now - 30L * 86_400_000) { all.remove(k); new = true } }
        if (new) save(c, all)
    }
    /** What you said yourself when asked. */
    fun answer(c: Context, x: Coming, v: String) { val all = seen(c); val o = all.optJSONObject(x.key) ?: JSONObject().put("me", Alarms.said(c)?.optString("me")).put("e", x.end); o.put("v", v).put("you", true).remove("told"); all.put(x.key, o); save(c, all) }
    /** It is over, and it was settled that you were there. */
    fun there(c: Context, key: String): Boolean { settle(c); return seen(c).optJSONObject(key)?.optString("v") == "a" }
    /** For the page: every settled class it hasn't taken yet. */
    fun tell(c: Context): String { settle(c); val o = seen(c); val a = JSONArray(); o.keys().forEach { k -> val x = o.getJSONObject(k); if (x.has("v") && x.getString("v") != "?" && !x.has("told")) a.put(JSONObject().put("k", k).put("me", x.optString("me")).put("v", x.getString("v")).put("n", x.optInt("n")).put("own", x.optBoolean("own")).put("you", x.optBoolean("you")).put("place", x.optString("place"))) }; return a.toString() }
    fun told(c: Context, keys: String) { val o = seen(c); val a = JSONArray(keys); for (i in 0 until a.length()) o.optJSONObject(a.getString(i))?.put("told", true); save(c, o) }

    /** How far a place is from the building's outline, in metres; 0 inside. */
    fun away(at: DoubleArray, la: Double, lo: Double): Double {
        val ky = 111_320.0; val kx = ky * cos(la * PI / 180); val n = at.size / 2; var inside = false; var best = 1e9
        for (i in 0 until n) { val j = (i + n - 1) % n; val ax = (at[2 * j + 1] - lo) * kx; val ay = (at[2 * j] - la) * ky; val bx = (at[2 * i + 1] - lo) * kx; val by = (at[2 * i] - la) * ky
            if ((ay > 0) != (by > 0) && 0 < (bx - ax) * (0 - ay) / (by - ay) + ax) inside = !inside
            val l = (bx - ax) * (bx - ax) + (by - ay) * (by - ay); val t = if (l == 0.0) 0.0 else (-(ax * (bx - ax) + ay * (by - ay)) / l).coerceIn(0.0, 1.0); best = min(best, hypot(ax + t * (bx - ax), ay + t * (by - ay))) }
        return if (inside) 0.0 else best
    }
    /** The class as four bytes: the same on every phone in it, and no use to anyone else. */
    fun token(h: Held) = MessageDigest.getInstance("SHA-256").digest("30@RPR|${h.key}|${h.room}".toByteArray()).copyOf(4)
}

/** One look, a minute long. */
@SuppressLint("MissingPermission") class Looker : Service() {
    private val main = Handler(Looper.getMainLooper()); private var h: Held? = null; private var best: Location? = null; private val heard = HashMap<String, Int>(); private val id = ByteArray(4)
    private var spots: LocationListener? = null; private var scan: ScanCallback? = null; private var call: AdvertiseCallback? = null; private var level = -1; private var awake: PowerManager.WakeLock? = null
    override fun onBind(i: Intent?) = null
    companion object { /** A check is running; an update waits for it. */ @Volatile var busy = false }

    override fun onStartCommand(i: Intent?, flags: Int, start: Int): Int {
        val x = Attend.now(this); val cls = x?.let { y -> Alarms.coming(this).firstOrNull { it.key == y.key }?.copy(map = "") }
        val n = Notices.build(this, "attend", if (cls == null) "Checking you're in class" else "Checking you're in ${Notices.code(cls)}", x?.place ?: "Done in a moment", "attendance", cls, Sign("Checking", if (cls == null) "Are you in class?" else Notices.code(cls), x?.place ?: "Done in a moment", "think", cls?.let { Notices.place(this, it) }, cls?.colour ?: Sign.BLUE, icon = Notices.icon(this, "attendance"))).setOngoing(true).build()
        // Without the "all the time" permission Android refuses here, and there is nothing to look with.
        if (runCatching { if (Build.VERSION.SDK_INT >= 29) startForeground(5, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION) else startForeground(5, n) }.isFailure) { Attend.plan(this); stopSelf(); return START_NOT_STICKY }
        if (h != null) return START_NOT_STICKY
        if (x == null || !Attend.on(this)) { Attend.plan(this); stopSelf(); return START_NOT_STICKY }
        awake = getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "thirty:look").apply { acquire(80_000) }   // or a phone in a pocket falls asleep halfway
        busy = true; h = x; kotlin.random.Random(java.nio.ByteBuffer.wrap(Attend.token(x)).int.toLong() xor secret()).nextBytes(id); locate(); listen(); speak(); main.postDelayed(::finish, 60_000)
        return START_NOT_STICKY
    }
    /** So that one phone counts once in a class and can't be followed from one class to the next. */
    private fun secret(): Long { val p = getSharedPreferences("attend", MODE_PRIVATE); if (!p.contains("secret")) p.edit().putLong("secret", SecureRandom().nextLong()).apply(); return p.getLong("secret", 0) }

    private fun locate() {
        val lm = getSystemService(LocationManager::class.java); val l = object : LocationListener {
            override fun onLocationChanged(g: Location) { if (SystemClock.elapsedRealtimeNanos() - g.elapsedRealtimeNanos < 60_000_000_000 && g.hasAccuracy() && (best == null || g.accuracy <= best!!.accuracy + 5)) { best = g; speak() } }
            override fun onProviderEnabled(p: String) {}
            override fun onProviderDisabled(p: String) {}
            @Deprecated("Older phones call it") override fun onStatusChanged(p: String?, s: Int, e: Bundle?) {}
        }
        spots = l; lm.getProviders(true).filter { it != LocationManager.PASSIVE_PROVIDER }.forEach { p -> runCatching { lm.requestLocationUpdates(p, 1000L, 0f, l, Looper.getMainLooper()) } }
    }
    private fun far() = best?.takeIf { it.accuracy <= 100 }?.let { Attend.away(h!!.at, it.latitude, it.longitude) }
    /** Its own location says it is there: at the building, give or take what the phone admits to. */
    private fun own() = far()?.let { it <= max(15f, min(best!!.accuracy, 50f)) } ?: false
    private fun vouched() = (heard.values.maxOrNull() ?: 0) >= 1
    private fun elsewhere() = far()?.let { it > best!!.accuracy + 60 } ?: false

    private fun adapter() = getSystemService(BluetoothManager::class.java)?.adapter?.takeIf { it.isEnabled }
    /** Calls out this class and how sure we are of being in it, again whenever that changes. */
    private fun speak() {
        val l = if (own()) 3 else if (vouched()) (heard.values.max() - 1).coerceAtLeast(0) else 0; if (l == level) return
        val a = adapter()?.bluetoothLeAdvertiser ?: return; level = l; call?.let { runCatching { a.stopAdvertising(it) } }
        val data = byteArrayOf(l.toByte()) + Attend.token(h!!) + id
        val s = AdvertiseSettings.Builder().setAdvertiseMode(AdvertiseSettings.ADVERTISE_MODE_LOW_LATENCY).setTxPowerLevel(AdvertiseSettings.ADVERTISE_TX_POWER_HIGH).setConnectable(false).build()
        call = object : AdvertiseCallback() { override fun onStartFailure(e: Int) { say("calling out failed: $e") }; override fun onStartSuccess(s: AdvertiseSettings?) { say("calling out, level $l") } }
        runCatching { a.startAdvertising(s, AdvertiseData.Builder().addServiceData(ParcelUuid(Attend.SERVICE), data).build(), call) }.onFailure { say("calling out: $it") }
    }
    /** Only phones calling out this very class are heard. */
    private fun listen() {
        val s = adapter()?.bluetoothLeScanner ?: return; val u = ParcelUuid(Attend.SERVICE); val mask = byteArrayOf(0, -1, -1, -1, -1)
        scan = object : ScanCallback() {
            override fun onScanResult(t: Int, r: ScanResult) { val d = r.scanRecord?.getServiceData(u) ?: return; if (d.size != 9 || !d.copyOfRange(1, 5).contentEquals(Attend.token(h ?: return))) return
                val who = d.copyOfRange(5, 9); if (who.contentEquals(id)) return; val k = who.joinToString("") { "%02x".format(it) }; val v = d[0].toInt().coerceIn(0, 3); if (heard[k] != v) { heard[k] = v; say("heard $k, level $v, ${r.rssi} dBm"); speak() } }
            override fun onScanFailed(e: Int) { say("listening failed: $e") }
        }
        runCatching { s.startScan(listOf(ScanFilter.Builder().setServiceData(u, byteArrayOf(0) + Attend.token(h!!), mask).build()), ScanSettings.Builder().setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY).build(), scan) }.onFailure { say("listening: $it") }
    }
    private fun finish() {
        val x = h ?: return; val here = own() || vouched(); say("${x.key}: ${best?.let { "%.0f m from it, give or take %.0f".format(far() ?: -1.0, it.accuracy) } ?: "no location"}, ${heard.size} classmates, ${if (here) "here" else if (elsewhere()) "elsewhere" else "can't tell"}")
        Attend.note(this, x, here, !here && elsewhere(), own(), heard.size); Attend.plan(this); MainActivity.tell(); quiet(); h = null; stopForeground(STOP_FOREGROUND_REMOVE); stopSelf()
    }
    private fun quiet() { busy = false; main.removeCallbacksAndMessages(null); spots?.let { getSystemService(LocationManager::class.java).removeUpdates(it) }; adapter()?.let { a -> scan?.let { runCatching { a.bluetoothLeScanner?.stopScan(it) } }; call?.let { runCatching { a.bluetoothLeAdvertiser?.stopAdvertising(it) } } }; spots = null; scan = null; call = null; awake?.let { if (it.isHeld) it.release() }; awake = null }
    override fun onDestroy() { quiet(); super.onDestroy() }
    private fun say(s: String) { if (BuildConfig.TEST) Log.i("Attend", s) }
}
