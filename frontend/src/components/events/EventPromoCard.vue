<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  events: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['preview'])

const { locale } = useI18n()

const DISMISS_KEY = 'muv_event_promo_dismissed_at'
const DISMISS_COOLDOWN_MS = 30 * 60 * 1000 // 30 minutes
const INITIAL_DELAY_MS = 4000
const ROTATE_INTERVAL_MS = 10000

const visible = ref(false)
const currentIndex = ref(0)
let showTimer = null
let rotateTimer = null

const activeEvents = computed(() => {
  const list = (props.events || []).filter(e => e && e.isActive !== false && e.title)
  const now = Date.now()
  const upcoming = list.filter(e => {
    const t = new Date(e.date).getTime()
    return !Number.isNaN(t) && t >= now - 24 * 60 * 60 * 1000
  })
  return (upcoming.length > 0 ? upcoming : list).sort((a, b) => new Date(a.date) - new Date(b.date))
})

const currentEvent = computed(() => {
  if (activeEvents.value.length === 0) return null
  return activeEvents.value[currentIndex.value % activeEvents.value.length]
})

const localizedTitle = computed(() => {
  const t = currentEvent.value?.title
  if (!t) return ''
  return typeof t === 'string' ? t : (t[locale.value] || t.pt || t.en || '')
})

const localizedLocation = computed(() => {
  const loc = currentEvent.value?.location
  if (!loc) return ''
  return typeof loc === 'string' ? loc : (loc[locale.value] || loc.pt || loc.en || '')
})

const formattedDate = computed(() => {
  if (!currentEvent.value?.date) return ''
  try {
    return new Date(currentEvent.value.date).toLocaleDateString(locale.value, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  } catch {
    return ''
  }
})

const isFree = computed(() => {
  const loc = localizedLocation.value.toLowerCase()
  const desc = typeof currentEvent.value?.description === 'string'
    ? currentEvent.value.description.toLowerCase()
    : `${currentEvent.value?.description?.pt || ''} ${currentEvent.value?.description?.en || ''}`.toLowerCase()
  return loc.includes('gratuito') || loc.includes('free') || desc.includes('gratuit')
})

function isInCooldown() {
  try {
    const raw = sessionStorage.getItem(DISMISS_KEY)
    if (!raw) return false
    const elapsed = Date.now() - Number(raw)
    return !Number.isNaN(elapsed) && elapsed < DISMISS_COOLDOWN_MS
  } catch {
    return false
  }
}

function dismiss() {
  visible.value = false
  stopRotation()
  try {
    sessionStorage.setItem(DISMISS_KEY, String(Date.now()))
  } catch {
    // ignore storage errors
  }
}

function nextEvent() {
  if (activeEvents.value.length <= 1) return
  currentIndex.value = (currentIndex.value + 1) % activeEvents.value.length
}

function startRotation() {
  stopRotation()
  if (activeEvents.value.length > 1) {
    rotateTimer = setInterval(nextEvent, ROTATE_INTERVAL_MS)
  }
}

function stopRotation() {
  if (rotateTimer) {
    clearInterval(rotateTimer)
    rotateTimer = null
  }
}

function scheduleShow() {
  if (showTimer) clearTimeout(showTimer)
  if (activeEvents.value.length === 0 || isInCooldown() || visible.value) return
  showTimer = setTimeout(() => {
    if (activeEvents.value.length > 0 && !isInCooldown()) {
      visible.value = true
      startRotation()
    }
  }, INITIAL_DELAY_MS)
}

watch(activeEvents, (list) => {
  if (list.length === 0) {
    visible.value = false
    stopRotation()
  } else if (!visible.value) {
    scheduleShow()
  } else {
    startRotation()
  }
})

onMounted(() => {
  scheduleShow()
})

onUnmounted(() => {
  if (showTimer) clearTimeout(showTimer)
  stopRotation()
})
</script>

<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="transform translate-y-6 opacity-0 scale-95"
    enter-to-class="transform translate-y-0 opacity-100 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="transform translate-y-0 opacity-100 scale-100"
    leave-to-class="transform translate-y-6 opacity-0 scale-95"
  >
    <aside
      v-if="visible && currentEvent"
      aria-label="Evento em destaque"
      class="fixed bottom-5 left-4 sm:left-6 z-[85] w-[calc(100vw-2rem)] max-w-[340px] bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 rounded-xl shadow-2xl overflow-hidden"
    >
      <div class="relative flex gap-3 p-3.5">
        <button
          @click="dismiss"
          type="button"
          aria-label="Fechar aviso de evento"
          class="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#5c5e62] dark:text-zinc-300 flex items-center justify-center transition-colors"
        >
          <i class="pi pi-times text-[10px]"></i>
        </button>

        <button
          type="button"
          @click="emit('preview', currentEvent)"
          class="shrink-0 w-20 h-24 rounded-lg overflow-hidden bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/10 cursor-pointer group"
        >
          <img
            :src="currentEvent.image"
            :alt="localizedTitle"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </button>

        <div class="min-w-0 flex-1 pr-5 flex flex-col">
          <div class="flex items-center gap-1.5 mb-1">
            <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#3e6ae1]/10 text-[#3e6ae1] text-[10px] font-semibold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#3e6ae1] animate-pulse"></span>
              Evento
            </span>
            <span
              v-if="isFree"
              class="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold uppercase tracking-wider"
            >
              Gratuito
            </span>
          </div>

          <h4 class="text-xs font-semibold text-[#171a20] dark:text-white leading-snug line-clamp-2 mb-1">
            {{ localizedTitle }}
          </h4>

          <p class="text-[11px] text-[#5c5e62] dark:text-zinc-400 truncate mb-0.5">
            <i class="pi pi-calendar text-[10px] mr-1"></i>{{ formattedDate }}
          </p>
          <p v-if="localizedLocation" class="text-[11px] text-[#5c5e62] dark:text-zinc-400 truncate">
            <i class="pi pi-map-marker text-[10px] mr-1"></i>{{ localizedLocation }}
          </p>
        </div>
      </div>

      <div class="px-3.5 pb-3.5 flex items-center gap-2">
        <a
          :href="currentEvent.link"
          target="_blank"
          rel="noopener noreferrer"
          class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] text-xs font-medium hover:opacity-90 transition-opacity"
        >
          Inscrever-se
          <i class="pi pi-arrow-up-right text-[10px]"></i>
        </a>
        <button
          type="button"
          @click="emit('preview', currentEvent)"
          class="px-3 py-1.5 rounded-[4px] bg-[#f4f4f4] dark:bg-white/10 text-[#171a20] dark:text-white text-xs font-medium hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
        >
          Detalhes
        </button>
      </div>

      <div
        v-if="activeEvents.length > 1"
        class="px-3.5 pb-2.5 flex items-center justify-center gap-1.5"
      >
        <button
          v-for="(ev, idx) in activeEvents"
          :key="ev._id || ev.link || idx"
          type="button"
          :aria-label="`Ver evento ${idx + 1}`"
          @click="currentIndex = idx; startRotation()"
          class="h-1.5 rounded-full transition-all"
          :class="currentIndex % activeEvents.length === idx ? 'w-5 bg-[#3e6ae1]' : 'w-1.5 bg-black/20 dark:bg-white/25'"
        ></button>
      </div>
    </aside>
  </transition>
</template>
