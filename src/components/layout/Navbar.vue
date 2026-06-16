<template>
    <header class="fixed top-0 left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm z-50">
        <nav class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

            <!-- Logo -->
            <a href="#" class="text-2xl font-bold text-gray-900 dark:text-white">
                Menghoung<span class="text-blue-600">.</span>
            </a>

            <!-- Navigation Links -->
            <ul class="hidden md:flex items-center gap-10 font-medium text-gray-700 dark:text-gray-200">
                <li>
                    <a href="#home" class="hover:text-blue-600 transition-colors">
                        {{ t('nav.home') }}
                    </a>
                </li>

                <li>
                    <a href="#about" class="hover:text-blue-600 transition-colors">
                        {{ t('nav.about') }}
                    </a>
                </li>

                <li>
                    <a href="#project" class="hover:text-blue-600 transition-colors">
                        {{ t('nav.project') }}
                    </a>
                </li>

                <li>
                    <a href="#contact" class="hover:text-blue-600 transition-colors">
                        {{ t('nav.contact') }}
                    </a>
                </li>
            </ul>

            <!-- Right Section -->
            <div class="flex items-center gap-4">

                <!-- Language Switch -->
                <select v-model="locale" @change="changeLang(locale)"
                    class="border rounded px-2 py-1 dark:bg-gray-800 dark:text-white">
                    <option value="en">EN English</option>
                    <option value="km">KH ខ្មែរ</option>
                </select>

                <!-- Theme Toggle -->
                <button @click="toggleTheme" class="cursor-pointer text-xl text-gray-700 dark:text-yellow-400">
                    <!-- Dark mode -->
                    <i v-if="isDark" class="fa-regular fa-moon"></i>

                    <!-- Light mode -->
                    <i v-else class="fa-regular fa-sun"></i>
                </button>

            </div>

        </nav>
    </header>
</template>

<script setup>
import { useTheme } from '../../composables/useTheme'
import { useLanguage } from '../../stores/useStoreLanguage'

const { locale, t, changeLang } = useLanguage()

const { isDark, toggleTheme } = useTheme()
</script>