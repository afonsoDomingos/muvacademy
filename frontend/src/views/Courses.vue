<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useCourseStore } from '@/stores/course'
import CourseCard from '@/components/courses/CourseCard.vue'
import Dropdown from 'primevue/dropdown'
import InputText from 'primevue/inputtext'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const courseStore = useCourseStore()

const search = ref(route.query.search || '')
const selectedCategory = ref(route.query.category || '')
const selectedLevel = ref(route.query.level || '')
const page = ref(parseInt(route.query.page) || 1)

const courses = computed(() => courseStore.courses)
const pagination = computed(() => courseStore.pagination)
const loading = computed(() => courseStore.loading)
const categories = computed(() => courseStore.categories)

const levels = computed(() => [
  { value: '', label: t('courses.levels.all') },
  { value: 'iniciante', label: t('courses.levels.iniciante') },
  { value: 'intermediario', label: t('courses.levels.intermediario') },
  { value: 'avancado', label: t('courses.levels.avancado') }
])

const selectedCategoryName = computed(() => {
  if (!selectedCategory.value) return null
  const cat = categories.value.find(c => c.id === selectedCategory.value)
  return cat ? cat.name[locale.value] : null
})

const categoryIcon = computed(() => {
  const icons = {
    'engenharia-civil': 'pi-home',
    'energia-sustentabilidade': 'pi-sun',
    'gestao': 'pi-briefcase',
    'software': 'pi-code',
    'geoprocessamento': 'pi-map'
  }
  return icons[selectedCategory.value] || 'pi-book'
})

async function fetchCourses() {
  const params = {
    page: page.value,
    limit: 12,
    search: search.value || undefined,
    category: selectedCategory.value || undefined,
    level: selectedLevel.value || undefined
  }
  
  await courseStore.fetchCourses(params)
  
  // Update URL
  router.replace({
    query: { ...params, search: params.search || undefined }
  })
}

function handleSearch() {
  page.value = 1
  fetchCourses()
}

function changePage(newPage) {
  page.value = newPage
  fetchCourses()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch([selectedCategory, selectedLevel], () => {
  page.value = 1
  fetchCourses()
})

onMounted(async () => {
  await courseStore.fetchCategories()
  await fetchCourses()
})
</script>

<template>
  <div class="min-h-screen py-10 bg-white dark:bg-[#0a0a0c]">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
      <!-- Architectural Hero Header -->
      <div class="relative rounded-xl overflow-hidden mb-10 bg-[#171a20] py-14 px-8 sm:px-12 flex items-center justify-between">
        <div class="relative z-10 max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">
            {{ selectedCategory ? 'Categoria' : 'Academia MUV' }}
          </p>
          <h1 class="text-3xl sm:text-5xl font-display font-semibold text-white mb-3 tracking-tight">
            {{ selectedCategoryName || t('courses.title') }}
          </h1>
          <p class="text-white/75 text-sm sm:text-base max-w-xl">
            {{ selectedCategory ? 'Especialize-se com os melhores instrutores do mercado nesta área técnica.' : t('courses.subtitle') }}
          </p>
        </div>

        <div class="opacity-15 hidden lg:block">
          <i class="text-[96px] text-white pi" :class="categoryIcon"></i>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-5 mb-8 border border-black/[0.05] dark:border-white/10">
        <div class="grid md:grid-cols-4 gap-4">
          <div class="md:col-span-2">
            <span class="p-input-icon-left w-full h-full">
              <i class="pi pi-search text-[#5c5e62]" />
              <InputText
                v-model="search"
                :placeholder="t('courses.search')"
                class="w-full !bg-white dark:!bg-[#0a0a0c] !text-[#171a20] dark:!text-white !border-black/10 dark:!border-white/10 !rounded-[4px]"
                @keyup.enter="handleSearch"
              />
            </span>
          </div>

          <Dropdown
            v-model="selectedCategory"
            :options="[{ id: '', name: { [locale]: t('courses.filters.all') } }, ...categories]"
            :optionLabel="`name.${locale}`"
            optionValue="id"
            :placeholder="t('courses.filters.category')"
            class="w-full !bg-white dark:!bg-[#0a0a0c] !text-[#171a20] dark:!text-white !border-black/10 dark:!border-white/10 !rounded-[4px]"
            :pt="{ input: { class: '!text-[#171a20] dark:!text-white' } }"
          />

          <Dropdown
            v-model="selectedLevel"
            :options="levels"
            optionLabel="label"
            optionValue="value"
            :placeholder="t('courses.filters.level')"
            class="w-full !bg-white dark:!bg-[#0a0a0c] !border-black/10 dark:!border-white/10 !rounded-[4px]"
            :pt="{ input: { class: '!text-[#171a20] dark:!text-white' } }"
          />
        </div>
      </div>

      <!-- Courses Grid -->
      <div v-if="loading" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="i in 6" :key="i" class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-6 animate-pulse">
          <div class="w-full h-44 bg-black/5 dark:bg-white/5 rounded-lg mb-4"></div>
          <div class="h-5 bg-black/5 dark:bg-white/5 rounded mb-2 w-3/4"></div>
          <div class="h-4 bg-black/5 dark:bg-white/5 rounded w-1/2"></div>
        </div>
      </div>

      <div v-else-if="courses.length" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CourseCard v-for="course in courses" :key="course._id" :course="course" />
      </div>

      <div v-else class="text-center py-20">
        <i class="pi pi-search text-4xl text-[#5c5e62] mb-4"></i>
        <p class="text-[#5c5e62] dark:text-zinc-400 text-lg">{{ t('common.noResults') }}</p>
      </div>

      <!-- Pagination -->
      <div v-if="pagination.pages > 1" class="flex justify-center gap-2 mt-12">
        <button
          v-for="p in pagination.pages"
          :key="p"
          @click="changePage(p)"
          class="w-9 h-9 rounded-[4px] text-sm font-medium transition-colors"
          :class="page === p ? 'bg-[#3e6ae1] text-white' : 'bg-[#f4f4f4] dark:bg-white/5 text-[#171a20] dark:text-zinc-300 hover:bg-black/10'"
        >
          {{ p }}
        </button>
      </div>
    </div>
  </div>
</template>
