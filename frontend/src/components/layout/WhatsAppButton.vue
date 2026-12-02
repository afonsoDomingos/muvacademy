<script setup>
import { ref } from 'vue'

const showTooltip = ref(false)
const whatsappNumber = '258834802943'
const message = encodeURIComponent('Olá MUV Academy! Gostaria de saber mais sobre os vossos cursos e serviços de engenharia.')
</script>

<template>
  <div class="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-2.5 group">
    <!-- Tooltip / Greeting -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform translate-y-2 opacity-0"
    >
      <div 
        v-if="showTooltip"
        class="bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 px-3.5 py-2.5 rounded-[4px] shadow-lg max-w-[210px]"
      >
        <p class="text-xs text-[#171a20] dark:text-white font-medium">Precisa de ajuda ou quer inscrever-se? Fale connosco.</p>
      </div>
    </transition>

    <!-- Floating Button -->
    <a 
      :href="`https://wa.me/${whatsappNumber}?text=${message}`"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp MUV"
      class="w-12 h-12 bg-[#25D366] hover:bg-[#1ebe5a] rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
      @mouseenter="showTooltip = true"
      @mouseleave="showTooltip = false"
    >
      <i class="pi pi-whatsapp text-2xl text-white"></i>
    </a>
  </div>
</template>

<style scoped>
.group-hover\:rounded-full:hover {
  border-radius: 9999px !important;
}
</style>
