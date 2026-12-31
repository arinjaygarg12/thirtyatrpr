package com.thirtyatrpr.app

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.PredictiveBackHandler
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.time.LocalDate
import java.time.YearMonth
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.abs
import kotlin.math.roundToInt

import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.toggleableState
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset

/** A sheet that grows out of its tile, rests under the campus, and goes full when you scroll. */
@Composable fun Sheet(act: MainActivity, day: Day, o: Opened, gone: () -> Unit, leave: () -> Unit = {}, sit: Float = .24f, body: @Composable ColumnScope.(NestedScrollConnection) -> Unit) {
    val look = LocalLook.current; val d = LocalDensity.current; val go = rememberCoroutineScope(); val hap = LocalHapticFeedback.current; val grow = remember { Animatable(if (o.grown) 1f else 0f) }; val fresh = remember { Animatable(if (o.grown) 0f else 1f) }; val back = remember { Animatable(0f) }; val done by rememberUpdatedState(gone); var leaving by remember { mutableStateOf(false) }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val w = constraints.maxWidth.toFloat(); val h = constraints.maxHeight.toFloat(); val full = WindowInsets.statusBars.getTop(d) + with(d) { 6.dp.toPx() }; val rest = h * sit; val y = remember { Animatable(if (o.grown && act.sheetY >= 0) act.sheetY else rest) }; SideEffect { act.sheetY = y.value }
        fun close() { if (leaving) return; leaving = true; leave(); act.js("home()"); go.launch { launch { back.animateTo(0f) }; grow.animateTo(0f, spring(1f, 520f)); done() } }
        fun settle(v: Float) { val to = when { v > 1800 && y.value > rest * .8f || y.value > rest + h * .16f -> null; v < -700 || (y.value < (rest + full) / 2 && v < 700) -> full; else -> rest }; if (to == null) close() else go.launch { y.animateTo(to, spring(.84f, 420f), v) } }
        LaunchedEffect(Unit) { if (o.grown) fresh.animateTo(1f, tween(220)) }   // on its own: a drag or another move of the sheet must not stop its words from showing
        LaunchedEffect(Unit) { if (o.grown) { if (abs(y.value - rest) > 1) y.animateTo(rest, spring(.9f, 380f)); return@LaunchedEffect }; hap.performHapticFeedback(HapticFeedbackType.TextHandleMove); act.hold("sheet", true); grow.animateTo(1f, spring(.84f, 380f)); act.hold("sheet", false); if (!leaving) { act.js("free(${((full + 50 * d.density) / d.density).toInt()},${(rest / d.density).toInt()})"); if (act.day.screen != o.tile.id) act.js("open('${o.tile.id}')") } }
        val high0 = remember { act.high }; LaunchedEffect(act.high) { if (act.high != high0 && grow.value == 1f && !leaving) y.animateTo(full, spring(.9f, 420f)) }
        val low0 = remember { act.low }; LaunchedEffect(act.low) { if (act.low != low0 && grow.value == 1f && !leaving) y.animateTo(rest, spring(.9f, 380f)) }
        LaunchedEffect(Unit) { snapshotFlow { y.isRunning || y.value < rest * .5f || leaving }.collect { act.hold("pull", it) } }
        DisposableEffect(Unit) { onDispose { act.hold("sheet", false); act.hold("pull", false); act.hold("list", false) } }
        var reached by remember { mutableStateOf(false) }
        LaunchedEffect(day.screen) { if (day.screen == o.tile.id) reached = true else if (reached && day.screen == "home") { delay(250); if (act.day.screen == "home") close() } else if (reached && !leaving && day.screen !in OWN) done() }
        androidx.activity.compose.BackHandler(day.deep && !leaving) { act.js("back()") }
        PredictiveBackHandler(!leaving && !day.deep) { moves -> try { moves.collect { back.snapTo(it.progress) }; close() } catch (e: CancellationException) { go.launch { back.animateTo(0f) }; throw e } }
        val link = remember(full, rest) {
            object : NestedScrollConnection {
                override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset { if (available.y >= 0 || y.value <= full) return Offset.Zero; val to = (y.value + available.y).coerceAtLeast(full); val used = to - y.value; go.launch { y.snapTo(to) }; return Offset(0f, used) }
                override fun onPostScroll(consumed: Offset, available: Offset, source: NestedScrollSource): Offset { if (available.y <= 0 || source != NestedScrollSource.Drag) return Offset.Zero; go.launch { y.snapTo(y.value + available.y) }; return Offset(0f, available.y) }
                override suspend fun onPreFling(available: Velocity): Velocity { if (y.value <= full + 1 || abs(y.value - rest) < 1) return Velocity.Zero; settle(available.y); return available }
            }
        }
        val k = grow.value; val b = back.value
        fun m(a: Float, z: Float) = a + (z - a) * k
        val f = if (o.from.width == 0f) androidx.compose.ui.geometry.Rect(0f, h, w, h + 10) else o.from
        val left = m(f.left, b * 22 * d.density); val top = m(f.top, y.value + b * 60 * d.density); val right = m(f.right, w - b * 22 * d.density); val bottom = m(f.bottom, h - b * 40 * d.density)
        Box(Modifier.graphicsLayer { translationX = left; translationY = top }.size(with(d) { (right - left).coerceAtLeast(1f).toDp() }, with(d) { (bottom - top).coerceAtLeast(1f).toDp() }).clip(rememberNotch(6.dp)).background(lerp(o.tile.color, look.card, (k * 1.6f - .4f).coerceIn(0f, 1f)))) {
            Column(Modifier.fillMaxSize().graphicsLayer { alpha = ((k - .45f) / .55f).coerceIn(0f, 1f) }) {
                val pull = rememberDraggableState { dy -> go.launch { y.snapTo((y.value + dy).coerceAtLeast(full)) } }
                Row(Modifier.fillMaxWidth().background(lerp(look.card, o.tile.color, if (look.dark) .3f else .34f)).draggable(pull, Orientation.Vertical, onDragStopped = { settle(it) }).padding(14.dp, 12.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
                    if (day.deep) CompositionLocalProvider(LocalLook provides look.copy(headBtn = look.trayFrame, headInk = Color.White)) { Step("\u2039", "Back") { act.js("back()") } }
                    else Box(Modifier.size(38.dp).clip(rememberNotch(4.dp)).background(o.tile.color).padding(6.dp)) { PixelIcon(iconOf(o.tile), Modifier.fillMaxSize()) }
                    Pixel(if (o.tile.id == "timetable" && day.whose.isNotEmpty()) day.whose else o.tile.name, 30.sp, modifier = Modifier.weight(1f), maxLines = 1); BlockButton("Close", fill = look.trayFrame) { close() }
                }
                Column(Modifier.fillMaxSize().graphicsLayer { alpha = fresh.value; translationY = (1 - fresh.value) * 18.dp.toPx() }) { body(link) }
            }
            if (k < .5f) Box(Modifier.fillMaxSize().graphicsLayer { alpha = (1f - k * 2.2f).coerceIn(0f, 1f) }, Alignment.Center) { PixelIcon(iconOf(o.tile), Modifier.offset(y = (-2.5f).dp).size(36.dp)) }   // it leaves and lands as its own tile
        }
    }
}

/** The scrolling part of a screen. The campus rests while it moves. */
@Composable fun ColumnScope.SheetList(act: MainActivity, link: NestedScrollConnection, list: LazyListState = rememberLazyListState(), content: LazyListScope.() -> Unit) = Rows(act, Modifier.weight(1f).nestedScroll(link), list, content)
@Composable fun Rows(act: MainActivity, modifier: Modifier, list: LazyListState = rememberLazyListState(), content: LazyListScope.() -> Unit) {
    LaunchedEffect(list) { snapshotFlow { list.isScrollInProgress }.collect { act.hold("list", it) } }
    LazyColumn(modifier.fillMaxSize().imePadding(), list, contentPadding = PaddingValues(14.dp, 14.dp, 14.dp, 18.dp + WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()), content = content)
}

/* ---- things to press, for all the screens ---- */
@Composable fun Heading(text: String) = Pixel(text, 27.sp, modifier = Modifier.padding(top = 20.dp, bottom = 10.dp))

/** A few choices in one strip. The chosen one is a raised block. */
@Composable fun Choice(all: List<Pair<String, String>>, cur: String, modifier: Modifier = Modifier, on: (String) -> Color = { Gold }, pick: (String) -> Unit) {
    val look = LocalLook.current
    Row(modifier.clip(rememberNotch(4.dp)).background(look.well).padding(4.dp), Arrangement.spacedBy(3.dp)) {
        all.forEach { (id, name) ->
            val k by animateFloatAsState(if (id == cur) 1f else 0f, spring(.75f, 700f), label = "choice"); val c = on(id)
            Box(Modifier.weight(1f).semantics { selected = id == cur }.press(sink = 2.dp, label = name) { pick(id) }.clip(rememberNotch(3.dp)).background(lerp(look.well, c, k.coerceIn(0f, 1f))).lit(Color.Transparent, Color(0f, 0f, 0f, .22f * k.coerceIn(0f, 1f)), 0.dp, 4.dp).padding(4.dp, 9.dp, 4.dp, 12.dp), Alignment.Center) {
                Plain(name, 13.5.sp, lerp(look.ink, if (c.luminance() > .4f) Deep else Color.White, k.coerceIn(0f, 1f)), 700, maxLines = 1)
            }
        }
    }
}

@Composable fun Flip(on: Boolean, label: String, set: () -> Unit) {
    val look = LocalLook.current; val k by animateFloatAsState(if (on) 1f else 0f, spring(.6f, 600f), label = "flip")
    Box(Modifier.semantics { toggleableState = ToggleableState(on); contentDescription = label }.press(Role.Switch, 0.dp, label, set).padding(vertical = 5.dp).size(62.dp, 34.dp).clip(rememberNotch(4.dp)).background(lerp(look.rail, Color(0xFF2F9A44), k.coerceIn(0f, 1f))).lit(Color(0x22000000), Color.Transparent, 4.dp, 0.dp)) {
        Box(Modifier.offset { IntOffset((4.dp + 28.dp * k).roundToPx(), 4.dp.roundToPx()) }.size(26.dp).clip(rememberNotch(3.dp)).background(Color.White).lit(Color.Transparent, Color(0x33000000), 0.dp, 4.dp))
    }
}

/** Less, the value, more. */
@Composable fun Stepper(text: String, label: String, less: (() -> Unit)?, more: (() -> Unit)?) = Row(verticalAlignment = Alignment.CenterVertically) {
    val look = LocalLook.current
    @Composable fun one(s: String, say: String, go: (() -> Unit)?) = Box(Modifier.graphicsLayer { alpha = if (go == null) .35f else 1f }.press(label = say) { go?.invoke() }.size(38.dp).clip(rememberNotch(4.dp)).background(look.well).lit(Color(0x33FFFFFF), Color(0x22000000), 3.dp, 4.dp).semantics { contentDescription = say }, Alignment.Center) { Pixel(s, 26.sp, modifier = Modifier.offset(y = (-2).dp)) }
    one("\u2212", "Less: $label", less); Box(Modifier.widthIn(min = 82.dp).padding(horizontal = 7.dp), Alignment.Center) { Pixel(text, 20.sp, maxLines = 1) }; one("+", "More: $label", more)
}

/** A line with a name, what it does, and its control. */
@Composable fun Setting(label: String, hint: String, below: Boolean = false, control: @Composable () -> Unit) {
    val look = LocalLook.current
    @Composable fun words() { Plain(label, 15.sp, weight = 700); if (hint.isNotEmpty()) Plain(hint, 13.sp, look.soft) }
    Column(Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 11.dp, 14.dp, 13.dp)) {
        if (below) { words(); Spacer(Modifier.height(9.dp)); control() } else Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) { Column(Modifier.weight(1f)) { words() }; control() }
    }
}

/** A building's picture, fading into its block from the right. */
@Composable fun BoxScope.Side(p: ImageBitmap?, width: Float = .5f, foot: Dp = 10.dp) { if (p != null) Fade { a -> Box(Modifier.matchParentSize(), Alignment.CenterEnd) {
    Image(p, null, Modifier.fillMaxHeight().fillMaxWidth(width).padding(top = 9.dp, end = 5.dp, bottom = foot).graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen; alpha = a }.drawWithContent { drawContent(); drawRect(Brush.horizontalGradient(listOf(Color.Transparent, Color.Black), 0f, size.width * .58f), blendMode = BlendMode.DstIn) }, contentScale = ContentScale.Crop) } } }
@Composable fun Tag(text: String, fill: Color = Gold, ink: Color = Deep, modifier: Modifier = Modifier) = Box(modifier.clip(rememberNotch(3.dp)).background(fill).padding(8.dp, 2.dp, 8.dp, 4.dp)) { Pixel(text, 18.sp, ink, maxLines = 1) }

/** Puts a screen's question over the whole app while [on]. */
@Composable fun Over(act: MainActivity, on: Boolean, content: @Composable () -> Unit) { if (on) DisposableEffect(Unit) { act.over = content; onDispose { act.over = null } } }
