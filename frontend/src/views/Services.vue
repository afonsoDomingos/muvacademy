<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContentStore } from '@/stores/content'
import ServiceRequestModal from '@/components/services/ServiceRequestModal.vue'

const { locale } = useI18n()
const contentStore = useContentStore()
const services = ref([])
const loading = ref(true)
const showServiceModal = ref(false)
const selectedService = ref(null)

const fallbackImages = [
  '/images/courses/autocad.jpg',
  '/images/courses/pvsyst.jpg',
  '/images/courses/sap.jpg',
  '/images/courses/gis.jpg'
]

function resolveServiceImage(url, idx) {
  const fallback = fallbackImages[idx % fallbackImages.length]
  if (!url || typeof url !== 'string') return fallback
  if (url.includes('photo-1541888085916-3e00b39679de')) return '/images/courses/autocad.jpg'
  if (url.includes('photo-1509391366360-1e948fc8ecba')) return '/images/courses/pvsyst.jpg'
  return url
}

function onImageError(event, idx) {
  const img = event?.target
  if (!img || img.dataset.fallbackApplied === '1') return
  img.dataset.fallbackApplied = '1'
  img.src = fallbackImages[idx % fallbackImages.length]
}

const openServiceModal = (service) => {
  selectedService.value = service
  showServiceModal.value = true
}

onMounted(async () => {
  window.scrollTo(0, 0)
  try {
    loading.value = true
    services.value = await contentStore.fetchServices()
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-[#0a0a0c]">
    <main>
      <!-- Hero -->
      <section class="py-16 sm:py-24 bg-[#f4f4f4] dark:bg-[#141416] border-b border-black/[0.06] dark:border-white/10">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div class="max-w-3xl">
            <p class="text-xs font-semibold tracking-widest uppercase text-[#5c5e62] dark:text-zinc-400 mb-3">
              Especialização MUV
            </p>
            <h1 class="text-4xl sm:text-6xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight leading-tight mb-5">
              Nossos Serviços
            </h1>
            <p class="text-[#393c41] dark:text-zinc-300 text-base sm:text-lg leading-relaxed">
              Descubra como a MUV pode impulsionar a sua organização através de consultoria especializada em Engenharia, Educação e Tecnologia.
            </p>
          </div>
        </div>
      </section>

      <!-- Grid -->
      <section class="py-16 sm:py-24 bg-white dark:bg-[#0a0a0c]">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div v-if="loading" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="i in 3" :key="i" class="h-96 rounded-xl bg-[#f4f4f4] dark:bg-[#141416] animate-pulse"></div>
          </div>

          <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="(service, idx) in services"
              :key="service._id || service.id"
              class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.05] dark:border-white/10 flex flex-col group"
            >
              <!-- Image -->
              <div class="h-52 w-full relative overflow-hidden bg-zinc-900">
                <img
                  :src="resolveServiceImage(service.image, idx)"
                  :alt="service.title?.[locale] || service.title?.pt || service.title"
                  @error="onImageError($event, idx)"
                  class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div class="absolute bottom-4 left-5 w-10 h-10 rounded-[4px] bg-[#3e6ae1] flex items-center justify-center text-white shadow-md">
                  <i :class="service.icon || 'pi pi-briefcase'" class="text-base"></i>
                </div>
              </div>

              <!-- Content -->
              <div class="p-6 flex flex-col flex-1">
                <h3 class="text-xl font-semibold text-[#171a20] dark:text-white mb-2.5">
                  {{ service.title?.[locale] || service.title?.pt || service.title }}
                </h3>
                <p class="text-[#5c5e62] dark:text-zinc-400 text-sm leading-relaxed mb-8 flex-1">
                  {{ service.description?.[locale] || service.description?.pt || service.description }}
                </p>

                <div class="pt-4 border-t border-black/[0.06] dark:border-white/10 flex justify-between items-center mt-auto">
                  <button
                    @click="openServiceModal(service)"
                    class="px-5 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium transition-colors"
                  >
                    Solicitar Orçamento
                  </button>
                  <i class="pi pi-arrow-right text-xs text-[#5c5e62] group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <ServiceRequestModal
      v-model:visible="showServiceModal"
      :service="selectedService"
    />
  </div>
</template>
