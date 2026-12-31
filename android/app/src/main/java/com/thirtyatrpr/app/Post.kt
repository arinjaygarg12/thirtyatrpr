package com.thirtyatrpr.app

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.Base64
import com.google.firebase.messaging.FirebaseMessaging
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL

/**
 * What arrives the moment it is sent (build/push.gs sends it): an announcement, or the word that a branch rep changed something, after which the phone
 * looks for itself what that means for you. A phone listens for everyone, for its group and for its branch, and nobody keeps a list of phones.
 */
class Post : FirebaseMessagingService() {
    override fun onMessageReceived(m: RemoteMessage) {
        val d = m.data; val c = applicationContext
        when (d["do"]) {
            "look" -> Alarms.look(c)
            "news" -> { val id = d["id"] ?: return; if (Alarms.said(c)?.optString("me").isNullOrEmpty()) return
                Notices.news(c, id, d["h"].orEmpty(), d["b"].orEmpty(), d["by"].orEmpty(), d["to"].orEmpty(), face(c, d["e"].orEmpty(), d["f"].orEmpty())); MainActivity.news() }
        }
    }

    companion object {
        /** Whoever announces, as their character looks: fetched once for each look. */
        private fun face(c: Context, who: String, look: String): Bitmap? {
            if (!Regex("2026[A-Z]{3}[0-9]{4}").matches(who) || !Regex("[0-9a-z]{1,12}").matches(look)) return null
            val f = File(c.cacheDir, "face_${who}_$look.webp")
            if (!f.exists()) runCatching {
                val u = URL("https://firestore.googleapis.com/v1/projects/thirtyatrpr/databases/(default)/documents/faces/$who").openConnection() as HttpURLConnection; u.connectTimeout = 5000; u.readTimeout = 5000
                val b = try { Base64.decode(JSONObject(u.inputStream.bufferedReader().readText()).getJSONObject("fields").getJSONObject("w").getString("stringValue"), Base64.DEFAULT) } finally { u.disconnect() }
                c.cacheDir.listFiles()?.filter { it.name.startsWith("face_${who}_") }?.forEach { it.delete() }; f.writeBytes(b)
            }.onFailure { android.util.Log.w("Thirty", "face", it) }
            return BitmapFactory.decodeFile(f.path)
        }
        /** Listens for the groups the plan names, and stops listening for the ones it no longer does. A test build has channels of its own. */
        fun join(c: Context, plan: JSONObject) {
            if (BuildConfig.SEM1 || plan.optString("me").isEmpty()) return; val p = c.getSharedPreferences("post", Context.MODE_PRIVATE); val had = p.getStringSet("topics", null).orEmpty(); val t = plan.list("ch"); if (t.isEmpty()) return
            val want = t.map { (if (BuildConfig.TEST) "t-" else "") + it.getString("t") }.filter { Regex("[A-Za-z0-9_-]{1,40}").matches(it) }.toSet(); if (want == had) return
            fun keep(on: Boolean, x: String) { synchronized(this) { val now = p.getStringSet("topics", null).orEmpty(); p.edit().putStringSet("topics", if (on) now + x else now - x).commit() } }
            runCatching { val m = FirebaseMessaging.getInstance(); (want - had).forEach { x -> m.subscribeToTopic(x).addOnSuccessListener { keep(true, x) } }; (had - want).forEach { x -> m.unsubscribeFromTopic(x).addOnSuccessListener { keep(false, x) } } }.onFailure { android.util.Log.w("Thirty", "channels", it) }
        }
    }
}
