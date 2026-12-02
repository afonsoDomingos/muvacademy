<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  course: { type: Object, required: true }
})

const { t, locale } = useI18n()

const title = computed(() => props.course.title?.[locale.value] || props.course.title?.pt)
const description = computed(() => props.course.shortDescription?.[locale.value] || props.course.shortDescription?.pt)
const price = computed(() => locale.value === 'en' ? props.course.priceUSD : props.course.priceMZN)
const currency = computed(() => locale.value === 'en' ? 'USD' : 'MZN')
const hasDiscount = computed(() => {
  if (locale.value === 'en') return props.course.discountUSD > 0
  return props.course.discountMZN > 0
})
const discountedPrice = computed(() => {
  if (locale.value === 'en') return props.course.priceUSD - (props.course.discountUSD || 0)
  return props.course.priceMZN - (props.course.discountMZN || 0)
})
</script>

<template>
  <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/10 group flex flex-col h-full transition-shadow duration-300 hover:shadow-lg">
    <!-- Image with subtle bottom gradient -->
    <div class="relative aspect-video overflow-hidden bg-zinc-900">
      <img
        v-if="course.image"
        :src="course.image"
        :alt="title"
        class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />
      <div v-else class="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
        <i class="pi pi-book text-5xl text-zinc-400 dark:text-white/20"></i>
      </div>

      <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>

      <!-- Badges -->
      <div class="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
        <span v-if="course.featured" class="px-2.5 py-0.5 bg-[#3e6ae1] text-white rounded-[4px] text-[10px] font-semibold uppercase tracking-wider">
          Destaque
        </span>
        <span class="px-2.5 py-0.5 bg-black/55 backdrop-blur-sm text-white rounded-[4px] text-[10px] font-medium uppercase tracking-wider">
          {{ t(`courses.levels.${course.level}`) }}
        </span>
      </div>

      <div class="absolute bottom-3.5 right-4 text-right">
        <div v-if="hasDiscount" class="text-[11px] text-white/75 line-through">
          {{ price.toLocaleString() }} {{ currency }}
        </div>
        <div class="text-lg font-semibold text-white">
          {{ (hasDiscount ? discountedPrice : price).toLocaleString() }}
          <span class="text-[11px] font-normal opacity-85">{{ currency }}</span>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6 flex flex-col flex-1">
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span
          v-for="cat in course.categories?.slice(0, 2)"
          :key="cat"
          class="text-[10px] font-semibold tracking-wider uppercase text-[#3e6ae1] bg-[#3e6ae1]/10 px-2 py-0.5 rounded-[4px]"
        >
          {{ cat }}
        </span>
      </div>

      <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-2 line-clamp-2 leading-snug">
        {{ title }}
      </h3>

      <p class="text-[#5c5e62] dark:text-zinc-400 text-sm line-clamp-2 mb-6 leading-relaxed flex-1">
        {{ description }}
      </p>

      <div class="flex items-center justify-between mt-auto pt-4 border-t border-black/[0.06] dark:border-white/10">
        <div v-if="course.instructor" class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
            <img
              v-if="course.instructor.avatar"
              :src="course.instructor.avatar"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-[#171a20] dark:text-white text-[10px] font-semibold">{{ course.instructor.name?.charAt(0) }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-xs text-[#171a20] dark:text-white font-medium truncate max-w-[110px]">{{ course.instructor.name }}</span>
            <span class="text-[10px] text-[#5c5e62] dark:text-zinc-500">Instrutor</span>
          </div>
        </div>

        <RouterLink
          :to="`/courses/${course.slug || course._id}`"
          class="px-5 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium transition-colors inline-flex items-center gap-1.5"
        >
          {{ t('courses.card.view') }}
          <i class="pi pi-arrow-right text-[10px]"></i>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
