package com.thirtyatrpr.app

import android.content.Context
import androidx.credentials.ClearCredentialStateRequest
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialOption
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.NoCredentialException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential

/**
 * Which Google account this is, asked by Android itself. The page turns the answer into the sign-in it uses everywhere (build/native.js).
 * By itself: once, when the app opens and isn't connected. The account that already signed in on our website is offered first.
 */
object Google {
    /** Public: it only says which project the proof is for. */
    private const val PROJECT = "179913818545-0vpkphima999j8fs8ebdeiqvcfgio23m.apps.googleusercontent.com"
    private fun prefs(c: Context) = c.getSharedPreferences("google", Context.MODE_PRIVATE)
    /** After "no", or a log out, it waits to be asked. */
    fun quiet(c: Context) = prefs(c).getBoolean("quiet", false)
    fun quiet(c: Context, on: Boolean) = prefs(c).edit().putBoolean("quiet", on).apply()

    class Answer(val token: String = "", val say: String = "")

    /** self: the app is asking by itself. new: nobody is logged in here, so any account on the phone may be offered. */
    suspend fun ask(act: MainActivity, self: Boolean, new: Boolean): Answer {
        if (BuildConfig.TEST) act.intent.getStringExtra("google")?.let { return Answer(it) }
        suspend fun one(o: CredentialOption): String {
            val c = CredentialManager.create(act).getCredential(act, GetCredentialRequest.Builder().addCredentialOption(o).build()).credential
            return GoogleIdTokenCredential.createFrom((c as CustomCredential).data).idToken
        }
        fun sheet(known: Boolean) = GetGoogleIdOption.Builder().setServerClientId(PROJECT).setFilterByAuthorizedAccounts(known).setAutoSelectEnabled(known).build()
        return try {
            Answer(if (!self) one(GetSignInWithGoogleOption.Builder(PROJECT).setHostedDomainFilter("iitrpr.ac.in").build())
                else try { one(sheet(true)) } catch (e: NoCredentialException) { if (new) one(sheet(false)) else return Answer() })
        } catch (e: kotlinx.coroutines.CancellationException) { throw e
        } catch (e: GetCredentialCancellationException) { if (self) quiet(act, true); Answer()
        } catch (e: Exception) { android.util.Log.w("Thirty", "google", e); Answer(say = if (self) "" else "Google sign-in didn't work. Check your connection and try again.") }
    }
    /** So the next person to sign in here isn't handed the last one's account. */
    suspend fun forget(c: Context) { runCatching { CredentialManager.create(c).clearCredentialState(ClearCredentialStateRequest()) } }
}
