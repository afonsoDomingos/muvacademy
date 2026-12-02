<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import logoImg from '@/assets/logo.png'

const { t } = useI18n()
const currentYear = new Date().getFullYear()

const quickLinks = [
  { path: '/', label: 'nav.home' },
  { path: '/courses', label: 'nav.courses' },
  { path: '/services', label: 'Serviços', raw: true },
  { path: '/portifolio', label: 'Portfólio', raw: true },
  { path: '/vendas', label: 'Loja', raw: true }
]

const socialLinks = [
  { icon: 'pi pi-facebook', url: 'https://web.facebook.com/profile.php?id=61576660135894&locale=pt_BR', label: 'Facebook' },
  { icon: 'pi pi-instagram', url: 'https://www.instagram.com/muv_mz', label: 'Instagram' },
  { icon: 'pi pi-linkedin', url: 'https://www.linkedin.com/company/muv-educa%C3%A7%C3%A3o-engenharia', label: 'LinkedIn' },
  { icon: 'pi pi-youtube', url: 'https://www.youtube.com/@Muvmoza', label: 'YouTube' }
]
</script>

<template>
  <footer class="bg-white dark:bg-[#0a0a0c] border-t border-black/[0.08] dark:border-white/10 text-[#171a20] dark:text-zinc-300">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14">
      <div class="grid md:grid-cols-4 gap-10">
        <!-- Brand -->
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5 mb-4">
            <img :src="logoImg" alt="MUV Academy" class="h-7 w-auto" />
            <span class="text-sm font-display font-bold tracking-[0.28em] uppercase text-[#171a20] dark:text-white">MUV</span>
          </div>
          <p class="text-sm text-[#5c5e62] dark:text-zinc-400 max-w-md leading-relaxed">
            {{ t('footer.aboutText') }}
          </p>

          <!-- Social Links -->
          <div class="flex gap-2.5 mt-6">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.label"
              class="w-9 h-9 rounded-[4px] bg-[#f4f4f4] dark:bg-white/5 hover:bg-[#171a20] hover:text-white dark:hover:bg-white dark:hover:text-[#171a20] flex items-center justify-center text-[#5c5e62] dark:text-zinc-400 transition-colors"
            >
              <i :class="social.icon" class="text-sm"></i>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-widest text-[#171a20] dark:text-white mb-4">{{ t('footer.quickLinks') }}</h4>
          <ul class="space-y-2.5 text-sm">
            <li v-for="link in quickLinks" :key="link.path">
              <RouterLink :to="link.path" class="text-[#5c5e62] dark:text-zinc-400 hover:text-[#171a20] dark:hover:text-white transition-colors">
                {{ link.raw ? link.label : t(link.label) }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/login" class="text-[#5c5e62] dark:text-zinc-400 hover:text-[#171a20] dark:hover:text-white transition-colors">
                {{ t('nav.login') }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/register" class="text-[#5c5e62] dark:text-zinc-400 hover:text-[#171a20] dark:hover:text-white transition-colors">
                {{ t('nav.register') }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-widest text-[#171a20] dark:text-white mb-4">{{ t('footer.contact') }}</h4>
          <ul class="space-y-3.5 text-[13px] text-[#5c5e62] dark:text-zinc-400">
            <li class="flex items-start gap-2.5">
              <i class="pi pi-map-marker text-[#3e6ae1] mt-0.5 text-xs"></i>
              <div>
                <p class="font-semibold text-[#171a20] dark:text-white mb-0.5 uppercase text-[10px] tracking-wider">Sede</p>
                Bairro de Infulene B, Rua da Agricultura nº 114, Casa nº 14, 1º Andar Único – Maputo
              </div>
            </li>
            <li class="flex items-start gap-2.5">
              <i class="pi pi-map-marker text-[#3e6ae1] mt-0.5 text-xs"></i>
              <div>
                <p class="font-semibold text-[#171a20] dark:text-white mb-0.5 uppercase text-[10px] tracking-wider">Sucursal</p>
                Bairro de Nkobe – Matola, Moçambique
              </div>
            </li>
            <li class="flex items-center gap-2.5">
              <i class="pi pi-envelope text-[#3e6ae1] text-xs"></i>
              <span>globalmuv@muv.co.mz</span>
            </li>
            <li class="flex items-center gap-2.5">
              <i class="pi pi-phone text-[#3e6ae1] text-xs"></i>
              <span>+258 83 480 2943</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Minimal Tesla-style Bottom Legal Bar -->
      <div class="mt-12 pt-6 border-t border-black/[0.06] dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#5c5e62] dark:text-zinc-500">
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>MUV Academy &copy; {{ currentYear }}</span>
          <span>Developed by <a href="https://isvibe.vercel.app/" target="_blank" rel="noopener noreferrer" class="text-[#171a20] dark:text-zinc-300 hover:underline font-medium">Vibe</a></span>
        </div>
        <div class="flex gap-6">
          <a href="#" class="hover:text-[#171a20] dark:hover:text-white transition-colors">{{ t('footer.terms') }}</a>
          <a href="#" class="hover:text-[#171a20] dark:hover:text-white transition-colors">{{ t('footer.privacy') }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
