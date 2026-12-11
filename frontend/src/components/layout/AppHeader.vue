<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { useNotificationStore } from '@/stores/notification'
import logoImg from '@/assets/logo.png'

const { t, locale } = useI18n()
const route = useRoute()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const notificationStore = useNotificationStore()

const mobileMenuOpen = ref(false)
const userMenuOpen = ref(false)
const headerRef = ref(null)

const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
const user = computed(() => authStore.user)
const unreadCount = computed(() => notificationStore.unreadCount)
const isCollaborator = computed(() => authStore.isCollaborator)

const navLinks = computed(() => {
  const links = [
    { name: 'courses', path: '/courses', label: t('nav.courses') },
    { name: 'services', path: '/services', label: 'Serviços' },
    { name: 'portfolio', path: '/portifolio', label: 'Portfólio' },
    { name: 'about', path: '/about', label: 'Sobre Nós' },
    { name: 'shop', path: '/vendas', label: 'Loja' }
  ]

  if (isCollaborator.value) {
    links.push({ name: 'management-dashboard', path: '/management', label: 'Gestão ERP' })
  }

  return links
})

function toggleLanguage() {
  const newLocale = locale.value === 'pt' ? 'en' : 'pt'
  locale.value = newLocale
  localStorage.setItem('muv-language', newLocale)
}

function closeMenus() {
  userMenuOpen.value = false
  mobileMenuOpen.value = false
}

async function logout() {
  closeMenus()
  await authStore.logout()
}

function handleClickOutside(e) {
  if (headerRef.value && !headerRef.value.contains(e.target)) {
    userMenuOpen.value = false
  }
}

onMounted(() => {
  if (isAuthenticated.value) {
    notificationStore.fetchUnreadCount()
  }
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <header
    ref="headerRef"
    class="sticky top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0a0a0c]/95 backdrop-blur-md border-b border-black/[0.06] dark:border-white/10 transition-colors duration-200"
  >
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
      <div class="flex items-center justify-between h-14">
        <!-- Brand Wordmark (Tesla-inspired spacing) -->
        <RouterLink to="/" class="flex items-center gap-2.5 group shrink-0" @click="closeMenus">
          <img :src="logoImg" alt="MUV Academy" class="h-7 w-auto transition-transform duration-200 group-hover:scale-105" />
          <span class="text-[15px] font-display font-bold tracking-[0.22em] uppercase text-[#171a20] dark:text-white">
            MUV GROUP
          </span>
        </RouterLink>

        <!-- Center Navigation -->
        <nav class="hidden md:flex items-center gap-1 lg:gap-2">
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            @click="closeMenus()"
            class="px-3.5 py-1.5 rounded-[4px] text-[14px] font-medium text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/10 transition-colors"
            :class="{ 'bg-black/[0.06] dark:bg-white/10 font-semibold': route.name === link.name }"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <!-- Right Utility Icons -->
        <div class="flex items-center gap-1 sm:gap-2">
          <!-- Theme Toggle -->
          <button
            @click="themeStore.toggleTheme"
            class="w-9 h-9 rounded-[4px] flex items-center justify-center text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/10 transition-colors"
            :title="themeStore.isDark ? 'Modo Claro' : 'Modo Escuro'"
            aria-label="Alternar tema"
          >
            <i :class="themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'" class="text-[15px]"></i>
          </button>

          <!-- Language Globe Toggle -->
          <button
            @click="toggleLanguage"
            class="h-9 px-2.5 rounded-[4px] flex items-center gap-1.5 text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/10 transition-colors"
            :title="locale === 'pt' ? 'Switch to English' : 'Mudar para Português'"
          >
            <i class="pi pi-globe text-[15px]"></i>
            <span class="text-[11px] font-semibold tracking-wider uppercase">{{ locale }}</span>
          </button>

          <!-- Notifications (when authenticated) -->
          <RouterLink
            v-if="isAuthenticated"
            to="/dashboard"
            class="w-9 h-9 rounded-[4px] flex items-center justify-center text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/10 transition-colors relative"
            title="Notificações"
          >
            <i class="pi pi-bell text-[15px]"></i>
            <span
              v-if="unreadCount > 0"
              class="absolute top-1 right-1 w-4 h-4 bg-[#3e6ae1] text-white text-[9px] font-bold rounded-full flex items-center justify-center"
            >
              {{ unreadCount > 9 ? '9+' : unreadCount }}
            </span>
          </RouterLink>

          <!-- Account Menu -->
          <div class="relative">
            <button
              @click.stop="userMenuOpen = !userMenuOpen"
              class="h-9 px-2 rounded-[4px] flex items-center gap-2 text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/10 transition-colors"
              aria-label="Conta"
            >
              <template v-if="isAuthenticated">
                <div class="w-6 h-6 rounded-full bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] flex items-center justify-center text-[11px] font-bold">
                  {{ user?.name?.charAt(0).toUpperCase() }}
                </div>
              </template>
              <template v-else>
                <i class="pi pi-user text-[15px]"></i>
              </template>
            </button>

            <!-- Account Dropdown -->
            <transition name="fade">
              <div
                v-if="userMenuOpen"
                class="absolute right-0 mt-2 w-60 rounded-lg bg-white dark:bg-[#141416] border border-black/10 dark:border-white/10 shadow-xl py-2 z-50"
              >
                <template v-if="isAuthenticated">
                  <div class="px-4 py-2.5 border-b border-black/[0.06] dark:border-white/10">
                    <p class="text-[#171a20] dark:text-white font-semibold text-sm truncate">{{ user?.name }}</p>
                    <p class="text-[#5c5e62] dark:text-zinc-400 text-xs truncate">{{ user?.email }}</p>
                  </div>
                  <RouterLink
                    to="/dashboard"
                    class="flex items-center gap-3 px-4 py-2.5 text-sm text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/5"
                    @click="closeMenus"
                  >
                    <i class="pi pi-th-large text-xs"></i>
                    {{ t('nav.dashboard') }}
                  </RouterLink>
                  <RouterLink
                    to="/profile"
                    class="flex items-center gap-3 px-4 py-2.5 text-sm text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/5"
                    @click="closeMenus"
                  >
                    <i class="pi pi-user text-xs"></i>
                    {{ t('nav.profile') }}
                  </RouterLink>
                  <RouterLink
                    v-if="isAdmin"
                    to="/admin"
                    class="flex items-center gap-3 px-4 py-2.5 text-sm text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/5"
                    @click="closeMenus"
                  >
                    <i class="pi pi-cog text-xs"></i>
                    {{ t('nav.admin') }}
                  </RouterLink>
                  <div class="border-t border-black/[0.06] dark:border-white/10 mt-1 pt-1">
                    <button
                      @click="logout"
                      class="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-black/[0.04] dark:hover:bg-white/5 w-full text-left"
                    >
                      <i class="pi pi-sign-out text-xs"></i>
                      {{ t('nav.logout') }}
                    </button>
                  </div>
                </template>
                <template v-else>
                  <div class="px-4 py-2 border-b border-black/[0.06] dark:border-white/10">
                    <p class="text-xs font-semibold uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400">Conta MUV</p>
                  </div>
                  <RouterLink
                    to="/login"
                    class="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/5"
                    @click="closeMenus"
                  >
                    <i class="pi pi-sign-in text-xs"></i>
                    {{ t('nav.login') }}
                  </RouterLink>
                  <RouterLink
                    to="/register"
                    class="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-[#3e6ae1] hover:bg-black/[0.04] dark:hover:bg-white/5"
                    @click="closeMenus"
                  >
                    <i class="pi pi-user-plus text-xs"></i>
                    {{ t('nav.register') }}
                  </RouterLink>
                </template>
              </div>
            </transition>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden w-9 h-9 rounded-[4px] flex items-center justify-center text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.05] dark:hover:bg-white/10"
            aria-label="Menu"
          >
            <i :class="mobileMenuOpen ? 'pi pi-times' : 'pi pi-bars'" class="text-base"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="mobileMenuOpen" class="md:hidden bg-white dark:bg-[#0a0a0c] border-t border-black/[0.06] dark:border-white/10">
        <nav class="px-4 py-4 space-y-1">
          <RouterLink
            to="/"
            @click="closeMenus()"
            class="block px-4 py-2.5 text-sm font-medium text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/5 rounded-[4px]"
          >
            {{ t('nav.home') }}
          </RouterLink>
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            @click="closeMenus()"
            class="block px-4 py-2.5 text-sm font-medium text-[#171a20] dark:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/5 rounded-[4px]"
          >
            {{ link.label }}
          </RouterLink>
          <div v-if="!isAuthenticated" class="pt-3 mt-3 border-t border-black/[0.06] dark:border-white/10 grid grid-cols-2 gap-2">
            <RouterLink
              to="/login"
              class="btn btn-secondary text-center text-xs py-2.5"
              @click="closeMenus"
            >
              {{ t('nav.login') }}
            </RouterLink>
            <RouterLink
              to="/register"
              class="btn btn-primary text-center text-xs py-2.5"
              @click="closeMenus"
            >
              {{ t('nav.register') }}
            </RouterLink>
          </div>
        </nav>
      </div>
    </transition>
  </header>
</template>
