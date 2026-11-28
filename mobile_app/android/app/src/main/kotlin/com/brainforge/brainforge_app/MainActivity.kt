package com.brainforge.brainforge_app

import android.Manifest
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.speech.RecognizerIntent
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import java.util.Locale
import java.util.UUID

class MainActivity : FlutterActivity(), TextToSpeech.OnInitListener {
    companion object {
        private const val CHANNEL = "com.brainforge.brainforge_app/permissions"
        private const val REQ_RECORD_AUDIO = 1001
        private const val REQ_SPEECH_INPUT = 1002
    }

    private data class SpeakRequest(
        val text: String,
        val lang: String,
        val rate: Float,
        val pitch: Float,
        val queue: Boolean
    )

    private var methodChannel: MethodChannel? = null
    private var pendingMicResult: MethodChannel.Result? = null
    private var pendingSpeechRecResult: MethodChannel.Result? = null
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private val pendingSpeaks = mutableListOf<SpeakRequest>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (!hasMicPermission()) {
            ActivityCompat.requestPermissions(
                this,
                arrayOf(Manifest.permission.RECORD_AUDIO),
                REQ_RECORD_AUDIO
            )
        }
        initTtsIfNeeded()
    }

    private fun initTtsIfNeeded() {
        if (tts != null) return
        tts = TextToSpeech(this, this)
        tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(utteranceId: String?) {
                runOnUiThread {
                    methodChannel?.invokeMethod("ttsState", mapOf("speaking" to true))
                }
            }

            override fun onDone(utteranceId: String?) {
                runOnUiThread {
                    methodChannel?.invokeMethod("ttsState", mapOf("speaking" to false))
                }
            }

            @Deprecated("Deprecated in Java")
            override fun onError(utteranceId: String?) {
                runOnUiThread {
                    methodChannel?.invokeMethod("ttsState", mapOf("speaking" to false))
                }
            }
        })
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            ttsReady = true
            if (pendingSpeaks.isNotEmpty()) {
                val copy = pendingSpeaks.toList()
                pendingSpeaks.clear()
                copy.forEach { performSpeak(it) }
            }
        }
    }

    private fun performSpeak(req: SpeakRequest) {
        val engine = tts ?: return
        val locale = if (req.lang.lowercase().startsWith("en")) {
            Locale.US
        } else {
            Locale.forLanguageTag("id-ID")
        }
        val langRes = engine.setLanguage(locale)
        if (langRes == TextToSpeech.LANG_MISSING_DATA || langRes == TextToSpeech.LANG_NOT_SUPPORTED) {
            engine.language = Locale.US
        }
        engine.setSpeechRate(req.rate.coerceIn(0.5f, 2.0f))
        engine.setPitch(req.pitch.coerceIn(0.5f, 2.0f))
        val mode = if (req.queue) TextToSpeech.QUEUE_ADD else TextToSpeech.QUEUE_FLUSH
        val params = Bundle()
        val id = UUID.randomUUID().toString()
        engine.speak(req.text, mode, params, id)
    }

    private fun hasMicPermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        val ch = MethodChannel(flutterEngine.dartExecutor.binaryMessenger, CHANNEL)
        methodChannel = ch
        ch.setMethodCallHandler { call, result ->
            when (call.method) {
                "hasMicPermission" -> result.success(hasMicPermission())
                "requestMicPermission" -> {
                    if (hasMicPermission()) {
                        result.success(true)
                    } else {
                        pendingMicResult?.success(false)
                        pendingMicResult = result
                        ActivityCompat.requestPermissions(
                            this,
                            arrayOf(Manifest.permission.RECORD_AUDIO),
                            REQ_RECORD_AUDIO
                        )
                    }
                }
                "openAppSettings" -> {
                    val intent = Intent(
                        Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", packageName, null)
                    )
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    startActivity(intent)
                    result.success(true)
                }
                "speakText" -> {
                    initTtsIfNeeded()
                    val text = call.argument<String>("text")?.trim().orEmpty()
                    val lang = call.argument<String>("lang") ?: "id-ID"
                    val rate = (call.argument<Double>("rate") ?: 1.0).toFloat()
                    val pitch = (call.argument<Double>("pitch") ?: 1.05).toFloat()
                    val queue = call.argument<Boolean>("queue") ?: false
                    if (text.isEmpty()) {
                        result.success(false)
                        return@setMethodCallHandler
                    }
                    val req = SpeakRequest(text, lang, rate, pitch, queue)
                    if (!ttsReady) {
                        if (!queue) pendingSpeaks.clear()
                        pendingSpeaks.add(req)
                    } else {
                        performSpeak(req)
                    }
                    result.success(true)
                }
                "stopSpeak" -> {
                    pendingSpeaks.clear()
                    tts?.stop()
                    ch.invokeMethod("ttsState", mapOf("speaking" to false))
                    result.success(true)
                }
                "startSpeechRec" -> {
                    val lang = call.argument<String>("lang") ?: "id-ID"
                    val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                        putExtra(
                            RecognizerIntent.EXTRA_LANGUAGE_MODEL,
                            RecognizerIntent.LANGUAGE_MODEL_FREE_FORM
                        )
                        putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
                        putExtra(
                            RecognizerIntent.EXTRA_PROMPT,
                            if (lang.lowercase().startsWith("en")) "Speak clearly..." else "Bicara sekarang..."
                        )
                    }
                    try {
                        pendingSpeechRecResult?.success("")
                        pendingSpeechRecResult = result
                        startActivityForResult(intent, REQ_SPEECH_INPUT)
                    } catch (_: ActivityNotFoundException) {
                        pendingSpeechRecResult = null
                        result.error("NO_STT", "Speech recognition unavailable", null)
                    }
                }
                else -> result.notImplemented()
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQ_SPEECH_INPUT) {
            val cb = pendingSpeechRecResult
            pendingSpeechRecResult = null
            if (resultCode == Activity.RESULT_OK && data != null) {
                val matches = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)
                cb?.success(matches?.firstOrNull() ?: "")
            } else {
                cb?.success("")
            }
        }
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == REQ_RECORD_AUDIO) {
            val granted = grantResults.isNotEmpty() &&
                grantResults[0] == PackageManager.PERMISSION_GRANTED
            pendingMicResult?.success(granted)
            pendingMicResult = null
        }
    }

    override fun onDestroy() {
        tts?.stop()
        tts?.shutdown()
        super.onDestroy()
    }
}
