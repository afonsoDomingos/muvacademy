<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const showButton = ref(false)

function handleScroll() {
  showButton.value = window.scrollY > 400
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <transition name="fade">
    <button
      v-if="showButton"
      @click="scrollToTop"
      class="fixed bottom-24 right-6 z-[60] w-10 h-10 rounded-[4px] bg-white dark:bg-[#141416] text-[#171a20] dark:text-white border border-black/10 dark:border-white/15 shadow-md flex items-center justify-center hover:bg-[#f4f4f4] dark:hover:bg-white/10 transition-all duration-200 group"
      aria-label="Scroll to top"
    >
      <i class="pi pi-arrow-up text-sm group-hover:-translate-y-0.5 transition-transform"></i>
    </button>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
