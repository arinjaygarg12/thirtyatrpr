@file:OptIn(androidx.compose.foundation.ExperimentalFoundationApi::class)

package com.thirtyatrpr.app

import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.PageSize
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch

/** Cards side by side instead of a long page. The edge of the next one shows, so you know to swipe, and it is as tall as the card in view. */
@Composable fun Deck(n: Int, modifier: Modifier = Modifier, state: PagerState = rememberPagerState { n }, width: Dp? = null, card: @Composable (Int) -> Unit) = Column(modifier) {
    HorizontalPager(state, Modifier.fillMaxWidth().animateContentSize(), PaddingValues(end = if (n > 1 && width == null) 30.dp else 0.dp), if (width == null) PageSize.Fill else PageSize.Fixed(width), pageSpacing = 10.dp, verticalAlignment = Alignment.Top, key = { it }) { card(it) }
    if (n in 2..12 && width == null) Dots(n, state.currentPage)
}
@Composable private fun Dots(n: Int, at: Int) { val look = LocalLook.current
    Row(Modifier.fillMaxWidth().padding(top = 10.dp).semantics { contentDescription = "${at + 1} of $n" }, Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally)) { repeat(n) { Box(Modifier.size(if (it == at) 18.dp else 8.dp, 8.dp).background(if (it == at) look.ink else look.rail)) } } }

/** Names to jump to a card with, in one line you can swipe. */
@Composable fun Jump(names: List<Pair<String, Int>>, state: PagerState, tint: (Int) -> Color = { Gold }) { val look = LocalLook.current; val go = rememberCoroutineScope(); val on = names.lastOrNull { it.second <= state.currentPage }
    Row(Modifier.fillMaxWidth().padding(bottom = 10.dp).horizontalScroll(rememberScrollState()), Arrangement.spacedBy(7.dp)) { names.forEach { x -> val cur = x == on
        Box(Modifier.semantics { selected = cur }.press(sink = 2.dp, label = x.first) { go.launch { state.animateScrollToPage(x.second) } }.clip(rememberNotch(4.dp)).background(if (cur) tint(x.second) else look.well).padding(11.dp, 7.dp, 11.dp, 9.dp)) { Plain(x.first, 13.5.sp, if (!cur) look.ink else if (tint(x.second) == Gold) Deep else Color.White, 700, maxLines = 1) } } } }
