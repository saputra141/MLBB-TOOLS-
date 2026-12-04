package com.saputra141.mlbbtools.ui.navigation

sealed class Screen(val route: String) {
    object Home : Screen("home")
    object HeroDetail : Screen("hero_detail/{heroId}") {
        fun createRoute(heroId: String) = "hero_detail/$heroId"
    }
}
