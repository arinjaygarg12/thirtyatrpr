package com.thirtyatrpr.app

import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.awaitHorizontalTouchSlopOrCancellation
import androidx.compose.foundation.gestures.horizontalDrag
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import kotlin.math.roundToInt

/** White block letters with a dark edge, readable over any part of the campus. */
@Composable fun Carved(text: String, size: TextUnit, modifier: Modifier = Modifier) = Box(modifier, Alignment.Center) {
    for ((x, y) in listOf(0 to 4, 3 to 3, -3 to 3, 3 to 0, -3 to 0, 0 to -3)) BasicText(text, Modifier.offset(x.dp * .8f, y.dp * .8f), TextStyle(Deep, size, fontFamily = Pix, textAlign = TextAlign.Center, lineHeight = size * 1.02f))
    BasicText(text, Modifier.semantics { }, TextStyle(Color.White, size, fontFamily = Pix, textAlign = TextAlign.Center, lineHeight = size * 1.02f))
}

/** The whole screen is the campus: words at the top, what to press at the bottom, and between them whatever the page shows there. */
@Composable fun Front(act: MainActivity, title: String, text: String, step: Int, of: Int, back: () -> Unit, content: @Composable ColumnScope.() -> Unit) {
    val dens = act.resources.displayMetrics.density; var top by remember { mutableFloatStateOf(0f) }; var foot by remember { mutableFloatStateOf(0f) }; val rise = remember { Animatable(0f) }; val drop = remember { Animatable(0f) }
    LaunchedEffect(Unit) { launch { drop.animateTo(1f, spring(.7f, 320f)) }; rise.animateTo(1f, spring(.8f, 340f)) }
    LaunchedEffect(top, foot) { delay(120); if (foot > top + 40) act.js("free(${(top / dens).roundToInt()},${(foot / dens).roundToInt()})") }   // the page keeps what it shows in between
    BackHandler(onBack = back)
    Box(Modifier.fillMaxSize()) {
        Column(Modifier.fillMaxWidth().statusBarsPadding().padding(16.dp, 12.dp).onGloballyPositioned { if (it.size.height > 0) top = it.boundsInRoot().bottom }.graphicsLayer { translationY = (drop.value - 1) * 60.dp.toPx(); alpha = drop.value.coerceIn(0f, 1f) }, horizontalAlignment = Alignment.CenterHorizontally) {
            if (of > 1) Row(Modifier.padding(bottom = 10.dp).semantics { contentDescription = "Step ${step + 1} of $of" }, Arrangement.spacedBy(7.dp)) { repeat(of) { Box(Modifier.size(26.dp, 8.dp).background(if (it <= step) Gold else Color(0x991C1B3A))) } }
            AnimatedContent(title to text, transitionSpec = { (fadeIn(tween(220)) + slideInVertically { -it / 3 }) togetherWith fadeOut(tween(120)) }, label = "say") { (a, b) -> Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
                Carved(a, 38.sp); if (b.isNotEmpty()) Box(Modifier.padding(top = 11.dp).clip(rememberNotch(4.dp)).background(Color(0xE61C1B3A)).padding(12.dp, 5.dp, 12.dp, 7.dp)) { Plain(b, 14.sp, Color.White, 600, align = TextAlign.Center) } } }
        }
        Panel(Modifier.align(Alignment.BottomCenter).imePadding().navigationBarsPadding().padding(10.dp, 0.dp, 10.dp, 10.dp).widthIn(max = 560.dp).fillMaxWidth().onGloballyPositioned { foot = it.boundsInRoot().top }.graphicsLayer { translationY = (1 - rise.value) * 220.dp.toPx(); alpha = rise.value.coerceIn(0f, 1f) }) { Column(Modifier.padding(14.dp), content = content) }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable fun Setup(act: MainActivity, a: Ask) {
    val look = LocalLook.current; val o = a.d; fun say(what: String, vararg x: Any) = act.js("setup(${(listOf(what) + x).joinToString(",") { if (it is String) JSONObject.quote(it) else it.toString() }})")
    var gone by remember(a.kind) { mutableStateOf(false) }; fun end(what: String) { if (!gone) { gone = true; say(what) } }   // answered once, however fast it is tapped
    Front(act, a.title, a.text, o.optInt("step"), o.optInt("of"), { end("skip") }) {
        val tabs = o.words("tabs"); val tab = o.optInt("tab")
        if (tabs.isNotEmpty()) {
            Choice(tabs.mapIndexed { i, t -> i.toString() to t }, tab.toString(), Modifier.fillMaxWidth()) { say("tab", it.toInt()) }
            val shot = o.optString("photo").isNotEmpty(); if (shot) Box(Modifier.fillMaxWidth().padding(top = 12.dp), Alignment.Center) { Shot(act, o.getString("photo")) }
            key(tab) { Column(Modifier.padding(top = if (shot) 6.dp else 0.dp).height(if (shot) 190.dp else 232.dp).verticalScroll(rememberScrollState())) { o.list("parts").forEach { p -> val at = p.getInt("at"); val cur = p.getInt("cur"); val name = p.getString("name")
                val day = p.optJSONObject("slide"); if (day == null) Plain(name, 15.sp, weight = 700, modifier = Modifier.padding(top = 13.dp, bottom = 7.dp))
                if (day != null) DayLine(name, cur, day.getInt("n"), day.words("sky")) { say("part", at, it) } else
                FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
                    p.words("words").forEachIndexed { i, w -> Pick(w, i == cur) { say("part", at, i) } }
                    p.words("colours").forEachIndexed { i, c -> val on = i == cur
                        Box(Modifier.semantics { selected = on; contentDescription = "$name ${i + 1}" }.press(label = name) { say("part", at, i) }.size(43.dp).clip(rememberNotch(4.dp)).background(if (c.isEmpty()) look.well else hex(c)).drawWithContent { drawContent(); drawRect(Color(0x33000000), Offset(0f, size.height - 5.dp.toPx()), Size(size.width, 5.dp.toPx()))
                            if (on) { val w = 4.dp.toPx(); drawRect(Color.White, Offset(w * 1.35f, w * 1.35f), Size(size.width - w * 2.7f, size.height - w * 2.7f), style = Stroke(w * .8f)); drawRect(Deep, Offset(w / 2, w / 2), Size(size.width - w, size.height - w), style = Stroke(w)) } }, Alignment.Center) { if (c.isEmpty()) Plain("\u2715", 16.sp, look.soft) } }
                } } } }
        } else FlowRow(Modifier.padding(top = 2.dp), Arrangement.spacedBy(8.dp), Arrangement.spacedBy(8.dp)) { a.all.forEach { (id, name) -> Pick(name, id == o.optString("cur"), 16) { say("see", id) } } }
        Spacer(Modifier.height(14.dp))
        Row(Modifier.fillMaxWidth(), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) { BlockButton(o.optString("go", "Done"), Modifier.weight(1f), Grass, Deep) { end("go") }; if (tabs.isNotEmpty()) BlockButton("Surprise me", Modifier.weight(1f)) { say("dice") } }
        Box(Modifier.align(Alignment.CenterHorizontally).press(sink = 1.dp, label = a.skip) { end("skip") }.padding(16.dp, 10.dp, 16.dp, 2.dp)) { Plain(a.skip, 14.5.sp, look.soft, 700) }
    }
}
/** The whole day as one strip of sky. Slide to the hour the photo is taken. */
@Composable private fun DayLine(name: String, cur: Int, n: Int, sky: List<String>, pick: (Int) -> Unit) {
    var at by remember { mutableIntStateOf(cur) }; var held by remember { mutableStateOf(false) }; LaunchedEffect(cur) { if (!held) at = cur }; val set by rememberUpdatedState(pick); val brush = remember(sky) { androidx.compose.ui.graphics.Brush.horizontalGradient(sky.map { shade(it) }) }
    val said = at.times(1440 / n).let { m -> "${(m / 60 + 11) % 12 + 1}:${"%02d".format(m % 60)} ${if (m < 720) "AM" else "PM"}" }; Plain("$name, $said", 15.sp, weight = 700, modifier = Modifier.padding(top = 13.dp, bottom = 7.dp))
    androidx.compose.foundation.Canvas(Modifier.fillMaxWidth().height(40.dp).semantics { contentDescription = name; stateDescription = said; progressBarRangeInfo = ProgressBarRangeInfo(at.toFloat(), 0f..(n - 1).toFloat(), n - 2); setProgress { v -> val k = v.roundToInt().coerceIn(0, n - 1); at = k; set(k); true } }
        .pointerInput(n) { fun go(x: Float) { val k = (x / size.width * n).toInt().coerceIn(0, n - 1); if (k != at) { at = k; set(k) } }
            awaitEachGesture { val d = awaitFirstDown(); val s = awaitHorizontalTouchSlopOrCancellation(d.id) { c, _ -> c.consume() }; if (s == null) { if (currentEvent.changes.all { !it.pressed && !it.isConsumed }) go(d.position.x) } else { held = true; go(s.position.x); horizontalDrag(s.id) { go(it.position.x); it.consume() }; held = false } } }.clip(rememberNotch(4.dp))) {
        drawRect(brush); val w = 20.dp.toPx(); val b = 4.dp.toPx(); val x = (size.width - w) * at / (n - 1); drawRect(Deep, Offset(x, 0f), Size(w, size.height)); drawRect(Color.White, Offset(x + b, b), Size(w - 2 * b, size.height - 2 * b)) }
}
private fun shade(c: String): Color = Regex("[0-9.]+").findAll(c).map { it.value.toFloat() }.toList().let { if (c.startsWith("#")) hex(c) else Color(it[0] / 255, it[1] / 255, it[2] / 255) }
/** Your photo as others will see it. The last one stays until the new one is drawn. */
@Composable private fun Shot(act: MainActivity, key: String) { var last by remember { mutableStateOf(key) }; if (act.pictures.containsKey(key)) last = key; Face(act, last, 116) }
@Composable private fun Pick(name: String, on: Boolean, size: Int = 14, click: () -> Unit) { val look = LocalLook.current
    Box(Modifier.semantics { selected = on }.press(label = name, onClick = click).clip(rememberNotch(4.dp)).background(if (on) Gold else look.well).lit(Color.Transparent, Color(0x26000000), 0.dp, 4.dp).padding(12.dp, 8.dp, 12.dp, 12.dp)) { Plain(name, size.sp, if (on) Deep else look.ink, 700, maxLines = 1) } }
