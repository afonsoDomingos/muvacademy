<script setup>
import { ref, computed, onMounted } from 'vue'
import { contentService } from '@/services/content.service'
import { DEFAULT_MUV_SYSTEMS } from '@/utils/muvSystems'
import { useSiteContent } from '@/composables/useSiteContent'
import Dialog from 'primevue/dialog'

const { workPortfolioSections: cmsWorkSections, publicWorkDocuments, loadSiteContent } = useSiteContent()

const activeCategory = ref('all')
const projects = ref([])
const muvSystems = ref([])
const impactStats = ref([])
const loading = ref(true)
const showProjectDetail = ref(false)
const selectedProject = ref(null)
const activeThumbIndex = ref(0)
const dbCategories = ref([])
const activeDocCategory = ref('Todos')
const showPdfModal = ref(false)
const selectedPdf = ref(null)

const docCategories = computed(() => {
  const cats = new Set(['Todos'])
  publicWorkDocuments.value.forEach(doc => cats.add(doc.category))
  return Array.from(cats)
})

const filteredDocuments = computed(() => {
  if (activeDocCategory.value === 'Todos') return publicWorkDocuments.value
  return publicWorkDocuments.value.filter(doc => doc.category === activeDocCategory.value)
})

const openPdfPreview = (doc) => {
  selectedPdf.value = doc
  showPdfModal.value = true
}

const fetchData = async () => {
  try {
    loading.value = true
    const [projRes, statsRes, catRes, systemsRes] = await Promise.all([
      contentService.getProjects().catch(() => ({ data: { success: false } })),
      contentService.getSetting('impact_stats').catch(() => ({ data: { success: false } })),
      contentService.getSetting('project_categories').catch(() => ({ data: { success: false } })),
      contentService.getSetting('muv_systems').catch(() => ({ data: { success: false } }))
    ])

    if (projRes.data?.success) {
      projects.value = projRes.data.data.projects || []
    }

    if (statsRes.data?.success && statsRes.data.data.setting) {
      impactStats.value = statsRes.data.data.setting.value || []
    }

    if (catRes.data?.success && catRes.data.data.setting?.value) {
      dbCategories.value = catRes.data.data.setting.value
    }

    const sysSetting = systemsRes.data?.data?.setting
    if (sysSetting && Array.isArray(sysSetting.value)) {
      muvSystems.value = sysSetting.value
    } else {
      muvSystems.value = DEFAULT_MUV_SYSTEMS
    }
  } catch (error) {
    console.error('Erro ao buscar dados do portfólio:', error)
    muvSystems.value = DEFAULT_MUV_SYSTEMS
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
  loadSiteContent()
})

const combinedItems = computed(() => {
  const sysItems = (muvSystems.value || [])
    .filter(s => s && s.active !== false && s.title)
    .map((s, idx) => ({
      _id: `sys-${idx}`,
      title: s.title,
      subtitle: s.subtitle || '',
      category: s.category || 'Sistemas & Plataformas',
      description: s.description || '',
      images: s.image ? [s.image] : [],
      image: s.image || '',
      tags: Array.isArray(s.tags) ? s.tags : [],
      link: s.link || '#'
    }))

  const seenLinks = new Set(sysItems.map(i => (i.link || '').replace(/\/+$/, '').toLowerCase()).filter(Boolean))
  const seenTitles = new Set(sysItems.map(i => (i.title || '').trim().toLowerCase()))

  const extraProjects = (projects.value || [])
    .filter(p => {
      const normLink = (p.link || '').replace(/\/+$/, '').toLowerCase()
      const normTitle = (p.title || '').trim().toLowerCase()
      if (normLink && normLink !== '#' && seenLinks.has(normLink)) return false
      if (seenTitles.has(normTitle)) return false
      return true
    })
    .map(p => ({
      ...p,
      images: p.images && p.images.length ? p.images : (p.image ? [p.image] : [])
    }))

  return [...sysItems, ...extraProjects]
})

const categories = computed(() => {
  const map = new Map()
  map.set('all', 'Todos')

  combinedItems.value.forEach(item => {
    if (item.category) {
      const matched = dbCategories.value.find(c => c.id === item.category)
      map.set(item.category, matched ? matched.label : item.category)
    }
  })

  return Array.from(map.entries()).map(([id, label]) => ({ id, label }))
})

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return combinedItems.value
  return combinedItems.value.filter(p => p.category === activeCategory.value)
})

const workPortfolioSections = computed(() => {
  return cmsWorkSections.value.map(section => {
    const matchingCategories = section.id === 'consultorias'
      ? ['consultorias', 'consultoria']
      : ['fornecimento']

    const dynamicItems = (projects.value || [])
      .filter(p => matchingCategories.includes((p.category || '').toLowerCase()))
      .map(p => ({
        _id: p._id,
        title: p.title,
        client: p.subtitle || '',
        year: p.year || '',
        description: p.description || '',
        projectRef: p
      }))

    const staticItems = (section.items || []).map((item, idx) => ({
      ...item,
      _id: `work-${section.id}-${idx}`,
      projectRef: item.image
        ? {
            title: item.title,
            subtitle: item.client || '',
            category: item.category || section.title,
            description: item.description || '',
            images: [item.image],
            image: item.image,
            tags: item.tags || []
          }
        : null
    }))

    return {
      ...section,
      allItems: [...staticItems, ...dynamicItems]
    }
  })
})

const getCategoryLabel = (catId) => {
  const found = categories.value.find(c => c.id === catId)
  return found ? found.label : catId
}

const openProjectDetails = (project) => {
  selectedProject.value = project
  activeThumbIndex.value = 0
  showProjectDetail.value = true
}

const fallbackImages = [
  '/images/courses/sap.jpg',
  '/images/courses/autocad.jpg',
  '/images/courses/pvsyst.jpg',
  '/images/courses/gis.jpg'
]

const onImageError = (event, idx = 0) => {
  const img = event?.target
  if (!img || img.dataset.fallbackApplied === '1') return
  img.dataset.fallbackApplied = '1'
  img.src = fallbackImages[idx % fallbackImages.length]
}
</script>

<template>
  <div class="pb-20 animate-fade-in min-h-screen bg-white dark:bg-[#0a0a0c]">
    <!-- Architectural Hero Section -->
    <section class="bg-[#171a20] text-white py-16 mb-12 relative overflow-hidden">
      <img
        src="/images/banners/tech-banner.jpg"
        alt="Portfólio MUV"
        class="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent"></div>
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <p class="text-xs font-semibold uppercase tracking-widest text-white/70 mb-2">
          Ecossistema & Engenharia MUV
        </p>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-semibold mb-4 text-white tracking-tight">
          Nosso Portfólio & Sistemas
        </h1>
        <p class="text-base md:text-lg text-white/80 max-w-2xl leading-relaxed">
          Plataformas digitais, sistemas de inteligência artificial, engenharia e soluções estratégicas desenvolvidas pela MUV em Moçambique e além-fronteiras.
        </p>
      </div>
    </section>

    <!-- Quem Somos & Informação Histórica -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-14">
      <div class="grid lg:grid-cols-2 gap-6">
        <div class="bg-[#f4f4f4] dark:bg-[#141416] p-8 rounded-xl border border-black/[0.06] dark:border-white/10">
          <h2 class="text-xl md:text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-4 flex items-center gap-2.5">
            <i class="pi pi-users text-[#3e6ae1] text-base"></i>
            Quem Somos
          </h2>
          <div class="space-y-3 text-[#5c5e62] dark:text-zinc-400 leading-relaxed text-sm">
            <p>
              A <strong class="text-[#171a20] dark:text-white">MUV – EDUCAÇÃO & ENGENHARIA</strong> é uma empresa moçambicana, fundada em 2005 e sediada na província de Maputo, especializada no fornecimento de materiais elétricos, geração e armazenamento de energia e desenvolvimento de sistemas tecnológicos.
            </p>
            <p>
              Unimos engenharia de campo, consultoria financeira/técnica e plataformas digitais inteligentes para aumentar a eficiência de empresas, instituições e indústrias.
            </p>
          </div>
        </div>

        <div class="bg-[#f4f4f4] dark:bg-[#141416] p-8 rounded-xl border border-black/[0.06] dark:border-white/10 flex flex-col justify-between">
          <div>
            <h2 class="text-xl md:text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-4 flex items-center gap-2.5">
              <i class="pi pi-history text-[#3e6ae1] text-base"></i>
              Informação Histórica
            </h2>
            <p class="text-[#5c5e62] dark:text-zinc-400 leading-relaxed text-sm mb-4">
              Com atuação em todas as províncias de Moçambique e parcerias globais em armazenamento de energia e transformação digital, a MUV alia experiência técnica consolidada a soluções de software e IA sob medida.
            </p>
          </div>
          <div class="flex items-center gap-4 pt-4 border-t border-black/[0.06] dark:border-white/10">
            <div class="text-3xl font-display font-semibold text-[#3e6ae1]">+16</div>
            <div class="text-xs font-semibold uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400">
              Anos de Experiência em Engenharia & Formação
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Impact Stats Bar -->
    <section v-if="impactStats.length > 0" class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-14">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-8 border border-black/[0.06] dark:border-white/10">
        <div v-for="(stat, index) in impactStats" :key="index" class="flex flex-col items-center text-center p-2">
          <i :class="stat.icon" class="text-2xl text-[#3e6ae1] mb-3"></i>
          <div class="text-3xl md:text-4xl font-display font-semibold text-[#171a20] dark:text-white mb-1">
            +{{ stat.value }}
          </div>
          <p class="text-xs font-semibold uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- Portefólio de Trabalhos: 1. Consultorias | 2. Fornecimento de Bens e Materiais -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-14">
      <div class="mb-8">
        <p class="text-xs font-semibold tracking-widest uppercase text-[#3e6ae1] mb-2">
          Áreas de Actuação
        </p>
        <h2 class="text-2xl md:text-3xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
          Portefólio de Trabalhos
        </h2>
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        <div
          v-for="work in workPortfolioSections"
          :key="work.id"
          class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-6 sm:p-8 border border-black/[0.06] dark:border-white/10 flex flex-col"
        >
          <div class="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-black/[0.06] dark:border-white/10">
            <div class="flex items-start gap-4">
              <div class="w-11 h-11 rounded-lg bg-[#eef3fd] dark:bg-[#3e6ae1]/15 text-[#3e6ae1] flex items-center justify-center shrink-0">
                <i :class="work.icon" class="text-lg"></i>
              </div>
              <div>
                <span class="text-[11px] font-semibold uppercase tracking-widest text-[#3e6ae1]">
                  {{ work.number }}
                </span>
                <h3 class="text-xl font-display font-semibold text-[#171a20] dark:text-white">
                  {{ work.title }}
                </h3>
                <p class="text-xs sm:text-sm text-[#5c5e62] dark:text-zinc-400 mt-1 leading-relaxed">
                  {{ work.subtitle }}
                </p>
              </div>
            </div>
          </div>

          <div v-if="work.allItems.length > 0" class="space-y-4 flex-grow">
            <div
              v-for="(item, idx) in work.allItems"
              :key="item._id || idx"
              @click="item.projectRef ? openProjectDetails(item.projectRef) : null"
              class="group bg-white dark:bg-[#191a1f] rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/10 transition-all"
              :class="{ 'cursor-pointer hover:border-[#3e6ae1]/40 hover:shadow-md': item.projectRef }"
            >
              <div v-if="item.image" class="relative h-56 w-full overflow-hidden bg-[#171a20]">
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span class="absolute bottom-3 left-3 px-2.5 py-1 rounded-[4px] bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider">
                  Trabalho Realizado
                </span>
              </div>
              <div class="p-4">
                <div class="flex items-start justify-between gap-2 mb-1">
                  <h4 class="text-sm font-semibold text-[#171a20] dark:text-white">
                    {{ item.title }}
                  </h4>
                  <span v-if="item.year" class="text-[11px] font-medium text-[#3e6ae1] shrink-0">
                    {{ item.year }}
                  </span>
                </div>
                <p v-if="item.client" class="text-xs font-medium text-[#3e6ae1] mb-1.5">
                  {{ item.client }}
                </p>
                <p v-if="item.description" class="text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>

          <div
            v-else
            class="flex-grow flex flex-col items-center justify-center text-center py-8 px-4 rounded-lg bg-white/70 dark:bg-[#191a1f]/70 border border-dashed border-black/[0.1] dark:border-white/10"
          >
            <i :class="work.icon" class="text-2xl text-[#3e6ae1]/70 mb-2"></i>
            <p class="text-sm font-medium text-[#171a20] dark:text-white mb-1">
              Espaço preparado para registos de {{ work.title }}
            </p>
            <p class="text-xs text-[#5c5e62] dark:text-zinc-400 max-w-sm">
              Adicione trabalhos através do Painel Admin (categoria "{{ work.title }}") ou em <code class="text-[11px]">src/data/portfolioWorkData.js</code>.
            </p>
          </div>
        </div>
      </div>

      <!-- Documentação Pública: Cartas Abonatórias & Relatórios -->
      <div class="mt-10 bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-6 sm:p-8 border border-black/[0.06] dark:border-white/10">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-black/[0.06] dark:border-white/10">
          <div>
            <p class="text-xs font-semibold tracking-widest uppercase text-[#3e6ae1] mb-1">
              Transparência &amp; Comprovativos
            </p>
            <h3 class="text-xl sm:text-2xl font-display font-semibold text-[#171a20] dark:text-white">
              Cartas Abonatórias &amp; Relatórios Públicos (PDF)
            </h3>
            <p class="text-xs sm:text-sm text-[#5c5e62] dark:text-zinc-400 mt-1">
              Consulte e descarregue cartas abonatórias, relatórios técnicos de campo e registos de projectos realizados.
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in docCategories"
              :key="cat"
              type="button"
              @click="activeDocCategory = cat"
              class="px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors border"
              :class="[
                activeDocCategory === cat
                  ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
                  : 'bg-white dark:bg-[#191a1f] text-[#393c41] dark:text-zinc-300 border-black/[0.08] dark:border-white/10 hover:bg-black/[0.04]'
              ]"
            >
              {{ cat }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="doc in filteredDocuments"
            :key="doc.id"
            class="bg-white dark:bg-[#191a1f] rounded-xl p-5 border border-black/[0.06] dark:border-white/10 hover:border-[#3e6ae1]/35 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div class="flex items-start justify-between gap-3 mb-3">
                <div class="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                  <i class="pi pi-file-pdf text-lg"></i>
                </div>
                <span class="px-2.5 py-1 rounded-[4px] bg-[#f4f4f4] dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-[10px] font-semibold uppercase tracking-wider text-[#5c5e62] dark:text-zinc-300">
                  {{ doc.category }}
                </span>
              </div>
              <h4 class="text-sm font-semibold text-[#171a20] dark:text-white leading-snug mb-1.5">
                {{ doc.title }}
              </h4>
              <p class="text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed mb-4">
                {{ doc.description }}
              </p>
            </div>

            <div class="flex items-center gap-2 pt-3 border-t border-black/[0.06] dark:border-white/10">
              <button
                type="button"
                @click="openPdfPreview(doc)"
                class="flex-1 px-3 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <i class="pi pi-eye text-xs"></i> Visualizar
              </button>
              <a
                :href="doc.url"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-2 rounded-[4px] bg-[#f4f4f4] dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#171a20] dark:text-white text-xs font-medium border border-black/[0.08] dark:border-white/10 inline-flex items-center justify-center transition-colors"
                title="Abrir PDF em nova aba"
              >
                <i class="pi pi-external-link text-xs"></i>
              </a>
              <a
                :href="doc.url"
                download
                class="px-3 py-2 rounded-[4px] bg-[#f4f4f4] dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#171a20] dark:text-white text-xs font-medium border border-black/[0.08] dark:border-white/10 inline-flex items-center justify-center transition-colors"
                title="Descarregar PDF"
              >
                <i class="pi pi-download text-xs"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Filters Section -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-10">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="activeCategory = cat.id"
          class="px-4 py-2 rounded-[4px] text-xs sm:text-sm font-medium transition-colors border"
          :class="[
            activeCategory === cat.id
              ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
              : 'bg-[#f4f4f4] dark:bg-white/5 text-[#393c41] dark:text-zinc-300 border-black/[0.06] dark:border-white/10 hover:bg-black/5'
          ]"
        >
          {{ cat.label }}
        </button>
      </div>
    </section>

    <!-- Systems & Projects Grid -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 min-h-[360px]">
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="i in 6" :key="i" class="h-80 rounded-xl bg-[#f4f4f4] dark:bg-[#141416] animate-pulse"></div>
      </div>

      <div v-else-if="filteredProjects.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(project, pIdx) in filteredProjects"
          :key="project._id"
          @click="openProjectDetails(project)"
          class="group bg-[#f4f4f4] dark:bg-[#141416] border border-black/[0.06] dark:border-white/10 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
        >
          <!-- Image -->
          <div class="relative h-52 overflow-hidden bg-[#171a20]">
            <img
              :src="project.images?.[0] || project.image || fallbackImages[pIdx % fallbackImages.length]"
              :alt="project.title"
              @error="onImageError($event, pIdx)"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>

            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              <span class="px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider rounded-[4px]">
                {{ getCategoryLabel(project.category) }}
              </span>
              <a
                v-if="project.link && project.link !== '#'"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                class="w-8 h-8 rounded-[4px] bg-white/90 text-[#171a20] flex items-center justify-center hover:bg-white transition-colors"
                title="Abrir plataforma"
              >
                <i class="pi pi-external-link text-xs"></i>
              </a>
            </div>

            <div v-if="project.subtitle" class="absolute bottom-3.5 left-4 right-4">
              <p class="text-white/90 text-xs font-medium line-clamp-1">{{ project.subtitle }}</p>
            </div>
          </div>

          <!-- Content -->
          <div class="p-6 flex flex-col flex-grow">
            <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-2 leading-snug">
              {{ project.title }}
            </h3>
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm mb-4 flex-grow line-clamp-3 leading-relaxed">
              {{ project.description }}
            </p>

            <div v-if="project.tags && project.tags.length" class="flex flex-wrap gap-1.5 mb-5">
              <span
                v-for="(tag, idx) in project.tags.slice(0, 3)"
                :key="idx"
                class="px-2 py-0.5 bg-white dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-[#393c41] dark:text-zinc-300 text-[10px] font-medium rounded-[4px]"
              >
                {{ tag }}
              </span>
            </div>

            <div class="flex items-center gap-2.5 pt-4 border-t border-black/[0.06] dark:border-white/10 mt-auto">
              <a
                v-if="project.link && project.link !== '#'"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                class="flex-1 px-4 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium text-center transition-colors inline-flex items-center justify-center gap-1.5"
              >
                Aceder ao Sistema <i class="pi pi-external-link text-[10px]"></i>
              </a>
              <button
                type="button"
                @click.stop="openProjectDetails(project)"
                class="px-4 py-2 rounded-[4px] bg-white dark:bg-zinc-800 hover:bg-black/5 dark:hover:bg-zinc-700 text-[#171a20] dark:text-white text-xs font-medium border border-black/[0.08] dark:border-white/10 transition-colors"
              >
                Detalhes
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="flex flex-col items-center justify-center py-20 text-center">
        <i class="pi pi-filter-slash text-4xl text-[#5c5e62] mb-4"></i>
        <h3 class="text-xl font-semibold text-[#171a20] dark:text-white mb-1">Sem resultados</h3>
        <p class="text-[#5c5e62] dark:text-zinc-400 text-sm">Nenhum sistema encontrado para esta categoria no momento.</p>
      </div>
    </section>

    <!-- Call to Action Banner -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-20">
      <div class="bg-[#171a20] rounded-xl p-10 md:p-14 text-center text-white">
        <h2 class="text-2xl md:text-4xl font-display font-semibold mb-3 text-white">
          Precisa de um sistema sob medida?
        </h2>
        <p class="text-white/75 text-sm sm:text-base mb-7 max-w-xl mx-auto leading-relaxed">
          Desenvolvemos plataformas digitais, inteligência artificial, sistemas de engenharia e monitoria para a sua organização.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <router-link to="/services" class="btn btn-primary text-sm px-8">
            Iniciar Projeto
          </router-link>
          <router-link to="/about" class="px-8 py-2.5 rounded-[4px] bg-white text-[#171a20] text-sm font-medium hover:bg-[#f4f4f4] transition-colors">
            Conheça a Equipa
          </router-link>
        </div>
      </div>
    </section>

    <!-- Project Detail Dialog -->
    <Dialog
      v-model:visible="showProjectDetail"
      modal
      dismissableMask
      :header="selectedProject?.title"
      class="w-full max-w-4xl bg-white dark:bg-[#141416] overflow-hidden p-0"
      contentClass="!p-0 overflow-hidden"
    >
      <div v-if="selectedProject" class="flex flex-col lg:flex-row">
        <div class="w-full lg:w-1/2 p-6 bg-[#f4f4f4] dark:bg-black/20 flex flex-col justify-center">
          <div class="rounded-xl overflow-hidden bg-[#171a20] mb-4 flex items-center justify-center max-h-[60vh]">
            <img
              :src="selectedProject.images?.[activeThumbIndex] || selectedProject.images?.[0] || selectedProject.image"
              :alt="selectedProject.title"
              class="w-full max-h-[60vh] object-contain"
            />
          </div>
          <div v-if="selectedProject.images?.length > 1" class="flex gap-2">
            <button
              v-for="(img, idx) in selectedProject.images"
              :key="idx"
              @click="activeThumbIndex = idx"
              class="w-16 h-12 rounded-[4px] overflow-hidden border-2"
              :class="activeThumbIndex === idx ? 'border-[#3e6ae1]' : 'border-transparent opacity-60'"
            >
              <img :src="img" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <div class="w-full lg:w-1/2 p-6 sm:p-8 flex flex-col bg-white dark:bg-[#141416]">
          <span class="self-start text-[10px] font-semibold tracking-wider uppercase text-white bg-[#3e6ae1] px-2.5 py-1 rounded-[4px] mb-3">
            {{ getCategoryLabel(selectedProject.category) }}
          </span>
          <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-2">
            {{ selectedProject.title }}
          </h2>
          <p v-if="selectedProject.subtitle" class="text-xs font-medium text-[#3e6ae1] mb-4">
            {{ selectedProject.subtitle }}
          </p>
          <p class="text-sm text-[#5c5e62] dark:text-zinc-300 leading-relaxed mb-6 flex-1">
            {{ selectedProject.description }}
          </p>
          <div v-if="selectedProject.tags?.length" class="flex flex-wrap gap-1.5 mb-6">
            <span
              v-for="tag in selectedProject.tags"
              :key="tag"
              class="px-2.5 py-1 bg-[#f4f4f4] dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-xs rounded-[4px] text-[#171a20] dark:text-zinc-300"
            >
              {{ tag }}
            </span>
          </div>
          <div class="flex gap-3 pt-4 border-t border-black/[0.06] dark:border-white/10">
            <a
              v-if="selectedProject.link && selectedProject.link !== '#'"
              :href="selectedProject.link"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 btn btn-primary text-sm"
            >
              <i class="pi pi-external-link text-xs"></i> Visitar Plataforma
            </a>
            <button
              @click="showProjectDetail = false"
              class="btn btn-secondary text-sm"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </Dialog>

    <!-- PDF Viewer Dialog -->
    <Dialog
      v-model:visible="showPdfModal"
      modal
      dismissableMask
      :header="selectedPdf?.title"
      class="w-full max-w-5xl bg-white dark:bg-[#141416] overflow-hidden p-0"
      contentClass="!p-0 overflow-hidden"
    >
      <div v-if="selectedPdf" class="flex flex-col bg-white dark:bg-[#141416]">
        <div class="h-[72vh] w-full bg-[#f4f4f4] dark:bg-black/40">
          <iframe
            :src="selectedPdf.url"
            class="w-full h-full border-0"
            :title="selectedPdf.title"
          ></iframe>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 border-t border-black/[0.06] dark:border-white/10">
          <span class="text-xs text-[#5c5e62] dark:text-zinc-400">
            {{ selectedPdf.category }}
          </span>
          <div class="flex items-center gap-2">
            <a
              :href="selectedPdf.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary text-xs !py-2 !px-4 inline-flex items-center gap-1.5"
            >
              <i class="pi pi-external-link text-xs"></i> Abrir em nova aba
            </a>
            <a
              :href="selectedPdf.url"
              download
              class="btn btn-primary text-xs !py-2 !px-4 inline-flex items-center gap-1.5"
            >
              <i class="pi pi-download text-xs"></i> Descarregar PDF
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  </div>
</template>
