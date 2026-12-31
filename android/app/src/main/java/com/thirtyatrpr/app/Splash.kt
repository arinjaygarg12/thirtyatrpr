package com.thirtyatrpr.app

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.FilterQuality
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.res.imageResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import kotlin.math.hypot
import kotlin.math.sin

private val Dusk = Color(0xFF1B1A38)   // the same as the system's splash, so one becomes the other

/** The @ lands on a strip of campus and hops until the real one is ready. Then the dark comes apart in blocks. */
@Composable fun Splash(act: MainActivity, ready: Boolean, lift: () -> Unit) {
    var over by remember { mutableStateOf(false) }; if (over) return
    val hop = remember { Animatable(0f) }; val squash = remember { Animatable(0f) }; val name = remember { Animatable(0f) }; val out = remember { Animatable(0f) }; val ground = remember { List(7) { Animatable(0f) } }
    val now by rememberUpdatedState(ready); var late by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) { delay(5000); late = true }   // a slow connection: the bars are worth more than the show
    LaunchedEffect(Unit) {
        ground.forEachIndexed { i, a -> launch { delay(60L * kotlin.math.abs(i - 3)); a.animateTo(1f, spring(.55f, 380f)) } }
        launch { delay(260); name.animateTo(1f, spring(.7f, 320f)) }
        val hops = launch { delay(300); while (true) { hop.animateTo(1f, tween(500, easing = LinearEasing)); hop.snapTo(0f); squash.snapTo(1f); squash.animateTo(0f, spring(.45f, 700f)) } }
        delay(620); snapshotFlow { now || late }.first { it }; hops.cancel()   // no waiting for the hop to end: it flies up from wherever it is
        act.hold("splash", true); lift(); out.animateTo(1f, tween(620, easing = FastOutSlowInEasing)); act.hold("splash", false); over = true
    }
    val at = androidx.compose.ui.graphics.ImageBitmap.imageResource(R.drawable.splash_at)
    Box(Modifier.fillMaxSize().pointerInput(Unit) { awaitPointerEventScope { while (true) awaitPointerEvent().changes.forEach { it.consume() } } }, Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) {
            val k = out.value; if (k == 0f) { drawRect(Dusk); return@Canvas }
            val s = size.width / 9; val rows = (size.height / s).toInt() + 1; val far = hypot(size.width, size.height) / 2
            for (r in 0 until rows) for (c in 0 until 9) {
                val x = (c + .5f) * s; val y = (r + .5f) * s; val from = hypot(x - size.width / 2, y - size.height / 2) / far * .55f + ((r * 7 + c * 13) % 5) * .03f; val g = 1 - ((k - from) / .3f).coerceIn(0f, 1f)
                if (g > 0) drawRect(Dusk, Offset(x - s * g / 2 - .5f, y - s * g / 2 - .5f), Size(s * g + 1f, s * g + 1f))
            }
        }
        val fade = Modifier.graphicsLayer { alpha = (1 - out.value * 3f).coerceIn(0f, 1f) }
        Row(fade.offset(y = 62.dp)) {   // seven blocks of grass
            ground.forEach { a -> Canvas(Modifier.size(28.dp).graphicsLayer { alpha = a.value.coerceIn(0f, 1f); translationY = (1 - a.value) * 40.dp.toPx() }) {
                val u = size.width / 7; drawRect(Color(0xFF7A4B2B)); drawRect(Color(0xFF5C371F), Offset(0f, 5.6f * u), Size(size.width, 1.4f * u)); drawRect(Color(0xFF9A6540), Offset(u, 3.4f * u), Size(u, u)); drawRect(Color(0xFF9A6540), Offset(4 * u, 4.2f * u), Size(u, u))
                drawRect(Color(0xFF4FA93B), size = Size(size.width, 2f * u)); drawRect(Color(0xFF7BD15A), size = Size(size.width, .8f * u)); drawRect(Color(0xFF4FA93B), Offset(u, 2 * u), Size(u, .8f * u)); drawRect(Color(0xFF4FA93B), Offset(5 * u, 2 * u), Size(u, .8f * u))
            } }
        }
        Image(at, null, Modifier.size(288.dp).graphicsLayer {
            val up = sin(hop.value * Math.PI).toFloat(); translationY = -up * 34.dp.toPx() - out.value * 90.dp.toPx(); alpha = (1 - out.value * 3f).coerceIn(0f, 1f)
            scaleY = 1 - squash.value * .14f + up * .04f; scaleX = 1 + squash.value * .1f - up * .03f; transformOrigin = TransformOrigin(.5f, .667f)   // it squashes against the grass
        }, filterQuality = FilterQuality.None)
        BasicText(buildAnnotatedString { append("THIRTY"); withStyle(SpanStyle(Gold)) { append("@") }; append("RPR") }, fade.offset(y = 122.dp).graphicsLayer { alpha = name.value.coerceIn(0f, 1f); translationY = (1 - name.value) * 14.dp.toPx() }, TextStyle(Color.White, 34.sp, fontFamily = Pix))
    }
}
