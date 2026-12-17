<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useCourseStore } from '@/stores/course'
import { useContentStore } from '@/stores/content'
import afonsoImg from '@/assets/team/afonso.jpg'
import gilImg from '@/assets/team/gil.jpg'
import antonioImg from '@/assets/team/antonio.jpg'
import ServiceRequestModal from '@/components/services/ServiceRequestModal.vue'
import MuvGroupSection from '@/components/about/MuvGroupSection.vue'
import EventPromoCard from '@/components/events/EventPromoCard.vue'
import api from '@/services/api'
import Dialog from 'primevue/dialog'
import { extractYouTubeId, getYouTubeEmbedUrl, mergeYouTubeShorts } from '@/utils/youtube'
import { DEFAULT_MUV_SYSTEMS } from '@/utils/muvSystems'

const { t, locale } = useI18n()
const courseStore = useCourseStore()
const contentStore = useContentStore()
const route = useRoute()

const BANNERS_CACHE_KEY = 'muv-home-banners-v1'

const DEFAULT_BANNERS = [
  {
    _id: 'default-1',
    title: { pt: 'MUV Academy', en: 'MUV Academy' },
    subtitle: { pt: 'Capacitação técnica de elite em engenharia, energia e tecnologia.', en: 'Elite technical training in engineering, energy, and technology.' },
    ctaText: { pt: 'Explorar Cursos', en: 'Explore Courses' },
    ctaLink: '/courses',
    image: '/images/hero-premium.png'
  },
  {
    _id: 'default-2',
    title: { pt: 'Energia & Engenharia', en: 'Energy & Engineering' },
    subtitle: { pt: 'Soluções completas em energia solar, infraestruturas e consultoria.', en: 'Complete solutions in solar energy, infrastructure, and consultancy.' },
    ctaText: { pt: 'Solicitar Orçamento', en: 'Request Quote' },
    ctaLink: '#solutions',
    image: '/images/courses/pvsyst.jpg'
  }
]

function getInitialBanners() {
  try {
    const cached = localStorage.getItem(BANNERS_CACHE_KEY)
    if (cached) {
      const parsed = JSON.parse(cached)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch (e) {
    // ignore storage errors
  }
  return DEFAULT_BANNERS
}

const BROKEN_IMAGE_MAP = {
  'photo-1541888085916-3e00b39679de': '/images/courses/autocad.jpg',
  'photo-1509391366360-1e948fc8ecba': '/images/courses/pvsyst.jpg'
}

function resolveImageUrl(url, fallback = '/images/hero-premium.png') {
  if (!url || typeof url !== 'string') return fallback
  for (const [brokenId, replacement] of Object.entries(BROKEN_IMAGE_MAP)) {
    if (url.includes(brokenId)) return replacement
  }
  return url
}

function onImageError(event, fallback = '/images/courses/pvsyst.jpg') {
  const img = event?.target
  if (!img || img.dataset.fallbackApplied === '1') return
  img.dataset.fallbackApplied = '1'
  img.src = fallback
}

function optimizeBannerImage(url) {
  const resolved = resolveImageUrl(url, '/images/hero-premium.png')
  if (resolved.includes('res.cloudinary.com') && resolved.includes('/upload/') && !resolved.includes('f_auto')) {
    return resolved.replace('/upload/', '/upload/f_auto,q_auto:good,w_1600/')
  }
  return resolved
}

const DEFAULT_WORKSHOPS = [
  {
    _id: 'workshop-ia-negocios-dez-2026',
    title: {
      pt: 'WORKSHOP: Inteligência Artificial para Negócios',
      en: 'WORKSHOP: Artificial Intelligence for Business'
    },
    description: {
      pt: 'A MUV Educação & Engenharia convida-o a participar num workshop dedicado à Inteligência Artificial e às suas aplicações no contexto empresarial. Uma oportunidade para aprofundar conhecimentos, explorar novas ferramentas tecnológicas e compreender como a Inteligência Artificial pode contribuir para a inovação e o crescimento dos negócios. Palestrantes: Afonso Domingos e Gil Vilanculo. Temas: Inteligência Artificial e Estratégia Empresarial, Transformação Digital e Novos Modelos de Negócio, Inteligência Artificial Generativa e Engenharia de Prompts, entre outros. Duração: 1h30min. Modalidade: On-line (Google Meet). Inscrições gratuitas. Informações: +258 84 958 8704 / +258 87 810 0981.',
      en: 'MUV Educação & Engenharia invites you to a workshop dedicated to Artificial Intelligence and its business applications. An opportunity to deepen knowledge, explore new technological tools and understand how AI can drive innovation and business growth. Speakers: Afonso Domingos and Gil Vilanculo. Topics: AI & Business Strategy, Digital Transformation & New Business Models, Generative AI & Prompt Engineering, among others. Duration: 1h30min. Format: Online (Google Meet). Free registration. Info: +258 84 958 8704 / +258 87 810 0981.'
    },
    date: '2026-12-17T18:00:00+02:00',
    location: {
      pt: 'On-line (Google Meet) | 1h30min | Gratuito',
      en: 'Online (Google Meet) | 1h30min | Free'
    },
    image: '/images/workshops/workshop-ia-negocios-dez-2026.jpg',
    link: 'https://forms.gle/H1NehdQvB3VnCHRL8',
    isActive: true
  },
  {
    _id: 'workshop-data-science-ai-2026',
    title: {
      pt: 'WORKSHOP: Data Science, AI & Business Analytics',
      en: 'WORKSHOP: Data Science, AI & Business Analytics'
    },
    description: {
      pt: 'A MUV Educação & Engenharia convida-o a participar num workshop dedicado à Ciência de Dados, Inteligência Artificial e Business Analytics. Descubra como estas tecnologias estão a transformar empresas, indústrias e mercados, impulsionando a análise de dados, a inovação e a tomada de decisões estratégicas. Palestrante: Gil Vilanculos. Temas: Ciência de Dados e Estatística Aplicada, Machine Learning e Deep Learning, Séries Temporais e Modelos de Previsão, entre outros. Horário: 18h00 às 19h30. Inscrições gratuitas. Informações: +258 84 958 8704 / +258 87 810 0981.',
      en: 'MUV Educação & Engenharia invites you to a workshop dedicated to Data Science, Artificial Intelligence and Business Analytics. Discover how these technologies are transforming companies, industries and markets, driving data analysis, innovation and strategic decision-making. Speaker: Gil Vilanculos. Topics: Data Science & Applied Statistics, Machine Learning & Deep Learning, Time Series & Forecasting Models, among others. Time: 18:00 to 19:30. Free registration. Info: +258 84 958 8704 / +258 87 810 0981.'
    },
    date: '2026-12-22T18:00:00+02:00',
    location: {
      pt: 'On-line | 18h00 - 19h30 | Gratuito',
      en: 'Online | 18:00 - 19:30 | Free'
    },
    image: '/images/workshops/workshop-data-science-ai.jpg',
    link: 'https://forms.gle/7rTwfJStbWkhczYT6',
    isActive: true
  }
]

const featuredCourses = ref([])
const banners = ref(getInitialBanners())
const services = ref([])
const workshops = ref(DEFAULT_WORKSHOPS)
const partners = ref([])
const galleryPhotos = ref([])
const youtubeShorts = ref([])
const shortsTrackRef = ref(null)
const loadedShortKeys = ref({})

const markShortLoaded = (key) => {
  loadedShortKeys.value = { ...loadedShortKeys.value, [key]: true }
}
const muvSystems = ref([])
const selectedSystemCategory = ref('Todos')
const showSystemModal = ref(false)
const selectedSystem = ref(null)
const aboutUs = ref({
  title: 'MUV Educação e Engenharia',
  description:
    'A MUV é uma empresa moçambicana especializada em Educação, Engenharia e Transformação Digital, comprometida em impulsionar o desenvolvimento sustentável de pessoas e organizações. Acreditamos que educação e tecnologia são os motores do progresso - por isso, unimos formação de excelência e soluções tecnológicas práticas para preparar profissionais e empresas para os desafios do futuro.',
  image: '/images/banners/engineering-banner.jpg',
  mission:
    'Contribuir para o avanço da educação e da engenharia, oferecendo formações de excelência e soluções consultivas inovadoras, atuando como um hub integrador de marcas, pessoas e conhecimentos que impulsionam o desenvolvimento sustentável.',
  vision:
    'Ser reconhecida como uma referência global em educação técnico-profissional e consultoria em engenharia, impulsionando a inovação, a formação de profissionais qualificados e o sucesso de projetos estratégicos em Moçambique e além-fronteiras.',
  values: ['Excelência Educacional', 'Inovação', 'Colaboração', 'Integridade', 'Sustentabilidade']
})

const loading = ref(true)
const currentSlide = ref(0)
const courseSlide = ref(0)
const serviceSlide = ref(0)
const coursesTrackRef = ref(null)
const servicesTrackRef = ref(null)
let sliderInterval = null

const fallbackServiceImages = [
  '/images/courses/pvsyst.jpg',
  '/images/courses/autocad.jpg',
  '/images/courses/sap.jpg',
  '/images/courses/gis.jpg'
]

const showcaseCourses = computed(() => {
  if (featuredCourses.value && featuredCourses.value.length > 0) {
    return featuredCourses.value.map((c, idx) => ({
      id: c._id || c.slug || idx,
      slug: c.slug || c._id,
      category: c.categories?.[0] || 'Formação Técnica',
      title: c.title?.[locale.value] || c.title?.pt || 'Curso Técnico MUV',
      subtitle: c.shortDescription?.[locale.value] || c.shortDescription?.pt || 'Capacitação prática orientada para o mercado.',
      price: locale.value === 'en' ? `${(c.priceUSD || 0).toLocaleString()} USD` : `${(c.priceMZN || 0).toLocaleString()} MZN`,
      image: c.image || fallbackServiceImages[idx % fallbackServiceImages.length],
      link: `/courses/${c.slug || c._id}`
    }))
  }
  return [
    {
      id: 'c-1',
      category: 'Energia Solar',
      title: 'Dimensionamento Fotovoltaico com PVsyst',
      subtitle: 'Projete centrais solares e sistemas híbridos com precisão profissional.',
      price: 'Ver programa',
      image: '/images/courses/pvsyst.jpg',
      link: '/courses'
    },
    {
      id: 'c-2',
      category: 'Engenharia Civil',
      title: 'AutoCAD & Modelação Técnica',
      subtitle: 'Domine desenhos técnicos e projetos de infraestruturas do zero ao avançado.',
      price: 'Ver programa',
      image: '/images/courses/autocad.jpg',
      link: '/courses'
    },
    {
      id: 'c-3',
      category: 'Geoprocessamento',
      title: 'Sistemas de Informação Geográfica (GIS)',
      subtitle: 'Mapeamento, análise espacial e gestão territorial para projetos de engenharia.',
      price: 'Ver programa',
      image: '/images/courses/gis.jpg',
      link: '/courses'
    },
    {
      id: 'c-4',
      category: 'Gestão Empresarial',
      title: 'Sistemas SAP & Automação',
      subtitle: 'Capacitação executiva para operações industriais e corporativas.',
      price: 'Ver programa',
      image: '/images/courses/sap.jpg',
      link: '/courses'
    }
  ]
})

const showcaseServices = computed(() => {
  return (services.value || []).map((s, idx) => {
    const fallback = fallbackServiceImages[idx % fallbackServiceImages.length]
    return {
      ...s,
      displayTitle: s.title?.[locale.value] || s.title?.pt || s.title || 'Consultoria MUV',
      displayDescription: s.description?.[locale.value] || s.description?.pt || s.description || '',
      displayImage: resolveImageUrl(s.image, fallback),
      fallbackImage: fallback
    }
  })
})

const handleAutoScroll = () => {
  if (route.name === 'about') scrollTo('about')
  if (route.name === 'services') scrollTo('solutions')
}

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

watch(() => route.name, () => {
  handleAutoScroll()
})

const startSlider = () => {
  clearInterval(sliderInterval)
  sliderInterval = setInterval(() => {
    nextSlide()
  }, 6500)
}

const nextSlide = () => {
  if (banners.value.length > 0) {
    currentSlide.value = (currentSlide.value + 1) % banners.value.length
  }
}

const prevSlide = () => {
  if (banners.value.length > 0) {
    currentSlide.value = (currentSlide.value - 1 + banners.value.length) % banners.value.length
  }
}

const selectSlide = (index) => {
  currentSlide.value = index
  startSlider()
}

const scrollCourses = (targetIndex) => {
  const total = showcaseCourses.value.length
  if (!coursesTrackRef.value || total <= 0) return
  const clamped = (targetIndex + total) % total
  courseSlide.value = clamped
  const child = coursesTrackRef.value.children[clamped]
  if (child) {
    coursesTrackRef.value.scrollTo({
      left: child.offsetLeft - coursesTrackRef.value.offsetLeft,
      behavior: 'smooth'
    })
  }
}

const scrollServices = (targetIndex) => {
  const total = showcaseServices.value.length
  if (!servicesTrackRef.value || total <= 0) return
  const clamped = (targetIndex + total) % total
  serviceSlide.value = clamped
  const child = servicesTrackRef.value.children[clamped]
  if (child) {
    servicesTrackRef.value.scrollTo({
      left: child.offsetLeft - servicesTrackRef.value.offsetLeft,
      behavior: 'smooth'
    })
  }
}

const detectActiveSlide = (el) => {
  if (!el) return 0
  const scrollLeft = el.scrollLeft
  const children = Array.from(el.children)
  let closestIdx = 0
  let minDiff = Infinity
  children.forEach((child, idx) => {
    const diff = Math.abs((child.offsetLeft - el.offsetLeft) - scrollLeft)
    if (diff < minDiff) {
      minDiff = diff
      closestIdx = idx
    }
  })
  return closestIdx
}

const onCoursesScroll = () => {
  courseSlide.value = detectActiveSlide(coursesTrackRef.value)
}

const onServicesScroll = () => {
  serviceSlide.value = detectActiveSlide(servicesTrackRef.value)
}

const activeShorts = computed(() => {
  return (youtubeShorts.value || [])
    .filter(s => s && s.active !== false && extractYouTubeId(s.url))
    .map((s, idx) => ({
      ...s,
      id: extractYouTubeId(s.url),
      embedUrl: getYouTubeEmbedUrl(s.url),
      key: `${extractYouTubeId(s.url)}-${idx}`
    }))
})

const scrollShorts = (direction) => {
  if (!shortsTrackRef.value) return
  shortsTrackRef.value.scrollBy({
    left: direction * 340,
    behavior: 'smooth'
  })
}

const activeSystems = computed(() => {
  return (muvSystems.value || []).filter(s => s && s.active !== false && s.title)
})

const systemCategories = computed(() => {
  const cats = new Set(['Todos'])
  activeSystems.value.forEach(s => {
    if (s.category) cats.add(s.category)
  })
  return Array.from(cats)
})

const filteredSystems = computed(() => {
  if (selectedSystemCategory.value === 'Todos') return activeSystems.value
  return activeSystems.value.filter(s => s.category === selectedSystemCategory.value)
})

const openSystemModal = (sys) => {
  selectedSystem.value = sys
  showSystemModal.value = true
}

onMounted(async () => {
  startSlider()

  // Fetch Hero banners independently so slow endpoints never block the Hero
  contentStore.fetchHomeBanners()
    .then((bannersData) => {
      if (bannersData && bannersData.length > 0) {
        banners.value = bannersData
        if (currentSlide.value >= bannersData.length) currentSlide.value = 0
        try {
          localStorage.setItem(BANNERS_CACHE_KEY, JSON.stringify(bannersData))
        } catch (e) {
          // ignore quota errors
        }
      } else {
        banners.value = DEFAULT_BANNERS
        try {
          localStorage.removeItem(BANNERS_CACHE_KEY)
        } catch (e) {}
      }
    })
    .catch((e) => {
      console.error('Banners Error:', e)
    })

  try {
    loading.value = true
    const [coursesData, servicesData, workshopsRes, aboutRes, partnersRes, galleryRes, shortsRes, systemsRes] = await Promise.all([
      courseStore.fetchFeaturedCourses().catch(e => { console.error('FeaturedCourses Error:', e); return [] }),
      contentStore.fetchServices().catch(e => { console.error('Services Error:', e); return [] }),
      api.get('/workshops').catch(e => { console.error('Workshops Error:', e); return { data: { data: { workshops: [] } } } }),
      api.get('/content/settings/about_us').catch(e => { console.error('About Error:', e); return { data: { data: { setting: null } } } }),
      api.get('/content/settings/partners').catch(e => { console.error('Partners Error:', e); return { data: { data: { setting: null } } } }),
      api.get('/gallery').catch(e => { console.error('Gallery Error:', e); return { data: { data: { photos: [] } } } }),
      api.get('/content/settings/youtube_shorts').catch(e => { console.error('Shorts Error:', e); return { data: { data: { setting: null } } } }),
      api.get('/content/settings/muv_systems').catch(e => { console.error('Systems Error:', e); return { data: { data: { setting: null } } } })
    ])

    featuredCourses.value = coursesData || []
    const apiWorkshops = workshopsRes.data?.data?.workshops || []
    const existingLinks = new Set(apiWorkshops.map(w => w.link))
    const mergedWorkshops = [
      ...DEFAULT_WORKSHOPS.filter(w => !existingLinks.has(w.link)),
      ...apiWorkshops
    ]
    workshops.value = mergedWorkshops

    if (aboutRes.data?.data?.setting?.value) {
      aboutUs.value = aboutRes.data.data.setting.value
    }

    if (partnersRes.data?.data?.setting?.value) {
      partners.value = partnersRes.data.data.setting.value
    }

    if (galleryRes.data?.data?.photos) {
      galleryPhotos.value = galleryRes.data.data.photos
    }

    const shortsSetting = shortsRes.data?.data?.setting
    youtubeShorts.value = mergeYouTubeShorts(shortsSetting?.value)

    const systemsSetting = systemsRes.data?.data?.setting
    if (systemsSetting && Array.isArray(systemsSetting.value)) {
      muvSystems.value = systemsSetting.value
    } else {
      muvSystems.value = DEFAULT_MUV_SYSTEMS
    }

    setTimeout(handleAutoScroll, 300)

    if (!servicesData || servicesData.length === 0) {
      services.value = [
        { id: 1, title: { pt: 'Energia Solar', en: 'Solar Energy' }, description: { pt: 'Dimensionamento, armazenamento e instalação de sistemas fotovoltaicos para residências e indústrias.', en: 'Sizing, storage, and installation of photovoltaic systems.' }, icon: 'pi pi-sun', image: '/images/courses/pvsyst.jpg' },
        { id: 2, title: { pt: 'Consultoria Técnica', en: 'Technical Consultancy' }, description: { pt: 'Apoio especializado em infraestruturas, estudos de viabilidade e gestão de projetos.', en: 'Specialized support in infrastructure and project management.' }, icon: 'pi pi-briefcase', image: '/images/courses/autocad.jpg' },
        { id: 3, title: { pt: 'Sistemas SAP', en: 'SAP Systems' }, description: { pt: 'Implementação e formação em módulos empresariais de alta performance.', en: 'Implementation and training in elite business modules.' }, icon: 'pi pi-box', image: '/images/courses/sap.jpg' }
      ]
    } else {
      services.value = servicesData
    }
  } catch (e) {
    console.error('Error loading home data:', e)
  } finally {
    loading.value = false
  }
})

onUnmounted(() => {
  clearInterval(sliderInterval)
})

const stats = [
  { value: '500+', key: 'students' },
  { value: '20+', key: 'courses' },
  { value: '10+', key: 'instructors' },
  { value: '300+', key: 'certificates' }
]

const team = [
  { id: 'afonso', image: afonsoImg },
  { id: 'gil', image: gilImg },
  { id: 'antonio', image: antonioImg }
]

const showServiceModal = ref(false)
const selectedService = ref(null)

const openServiceModal = (service) => {
  selectedService.value = service
  showServiceModal.value = true
}

const showWorkshopImageModal = ref(false)
const selectedWorkshopImage = ref(null)

const openWorkshopImage = (workshop) => {
  selectedWorkshopImage.value = workshop
  showWorkshopImageModal.value = true
}

const isWorkshopPast = (workshop) => {
  if (!workshop?.date) return false
  const eventTime = new Date(workshop.date).getTime()
  if (Number.isNaN(eventTime)) return false
  return eventTime < Date.now()
}

const showGalleryModal = ref(false)
const selectedGalleryPhoto = ref(null)

const openGalleryPhoto = (photo) => {
  selectedGalleryPhoto.value = photo
  showGalleryModal.value = true
}

const galleryCategories = {
  campo: 'Campo',
  instalacao: 'Instalação',
  equipa: 'Equipa',
  formacao: 'Formação',
  evento: 'Evento',
  outro: 'Outro'
}

const isHashLink = (link) => typeof link === 'string' && link.startsWith('#')
const isExternalLink = (link) => typeof link === 'string' && (link.startsWith('http://') || link.startsWith('https://'))
</script>

<template>
  <div class="bg-white dark:bg-[#0a0a0c] min-h-screen transition-colors duration-200 pb-16">
    <!-- 1. HERO FULL-BLEED BANNER CAROUSEL (Tesla-inspired) -->
    <section class="relative h-[74vh] min-h-[520px] max-h-[780px] w-full overflow-hidden bg-[#0a0a0c]">
      <transition-group name="fade" tag="div" class="absolute inset-0">
        <div
          v-for="(banner, index) in banners"
          :key="banner._id"
          v-show="currentSlide === index"
          class="absolute inset-0"
        >
          <!-- Backdrop Image -->
          <img
            :src="optimizeBannerImage(banner.image)"
            :alt="banner.title?.[locale] || banner.title?.pt"
            :fetchpriority="index === 0 ? 'high' : 'auto'"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
            @error="onImageError($event, '/images/hero-premium.png')"
            class="w-full h-full object-cover object-center"
          />
          <!-- Architectural Contrast Scrim -->
          <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/75"></div>

          <!-- Top-Centered Headline & Dual Buttons -->
          <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 text-center">
            <h1 class="text-4xl sm:text-6xl lg:text-[64px] font-display font-semibold text-white tracking-tight leading-[1.08] drop-shadow-sm">
              {{ banner.title?.[locale] || banner.title?.pt }}
            </h1>
            <p class="text-sm sm:text-lg text-white/90 font-normal mt-3 mb-7 max-w-2xl mx-auto leading-relaxed">
              {{ banner.subtitle?.[locale] || banner.subtitle?.pt }}
            </p>

            <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                v-if="isHashLink(banner.ctaLink)"
                :href="banner.ctaLink"
                class="w-full sm:w-auto min-w-[196px] px-8 py-2.5 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-sm font-medium transition-colors text-center"
              >
                {{ banner.ctaText?.[locale] || banner.ctaText?.pt }}
              </a>
              <a
                v-else-if="isExternalLink(banner.ctaLink)"
                :href="banner.ctaLink"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full sm:w-auto min-w-[196px] px-8 py-2.5 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-sm font-medium transition-colors text-center"
              >
                {{ banner.ctaText?.[locale] || banner.ctaText?.pt }}
              </a>
              <RouterLink
                v-else
                :to="banner.ctaLink || '/courses'"
                class="w-full sm:w-auto min-w-[196px] px-8 py-2.5 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-sm font-medium transition-colors text-center"
              >
                {{ banner.ctaText?.[locale] || banner.ctaText?.pt }}
              </RouterLink>

              <a
                href="#solutions"
                class="w-full sm:w-auto min-w-[196px] px-8 py-2.5 rounded-[4px] bg-white hover:bg-[#f4f4f4] text-[#171a20] text-sm font-medium transition-colors text-center"
              >
                Saber mais
              </a>
            </div>
          </div>
        </div>
      </transition-group>

      <!-- Left & Right Edge Arrow Controls -->
      <button
        v-if="banners.length > 1"
        @click="prevSlide"
        aria-label="Slide anterior"
        class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-[4px] bg-white/85 hover:bg-white text-[#171a20] flex items-center justify-center shadow-md transition-all"
      >
        <i class="pi pi-chevron-left text-xs"></i>
      </button>
      <button
        v-if="banners.length > 1"
        @click="nextSlide"
        aria-label="Próximo slide"
        class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-[4px] bg-white/85 hover:bg-white text-[#171a20] flex items-center justify-center shadow-md transition-all"
      >
        <i class="pi pi-chevron-right text-xs"></i>
      </button>

      <!-- Bottom Center Pagination Dots -->
      <div v-if="banners.length > 1" class="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        <button
          v-for="(b, i) in banners"
          :key="i"
          @click="selectSlide(i)"
          :aria-label="`Ir para banner ${i + 1}`"
          class="w-2.5 h-2.5 rounded-full transition-all"
          :class="currentSlide === i ? 'bg-white scale-110' : 'bg-white/40 hover:bg-white/70'"
        ></button>
      </div>
    </section>

    <!-- 1B. MUV GROUP – Estrutura Organizacional & Ecossistema -->
    <MuvGroupSection />

    <!-- 2. FEATURED COURSES CAROUSEL (Large Photographic Cards + Peek + Dots) -->
    <section class="pt-8 pb-6 bg-white dark:bg-[#0a0a0c]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg sm:text-xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
            {{ t('home.courses.title') }}
          </h2>
          <RouterLink
            to="/courses"
            class="text-xs sm:text-sm font-medium text-[#393c41] dark:text-zinc-300 hover:text-[#3e6ae1] dark:hover:text-[#5c87ea] transition-colors inline-flex items-center gap-1.5"
          >
            {{ t('home.courses.viewAll') }} <i class="pi pi-arrow-right text-[11px]"></i>
          </RouterLink>
        </div>

        <div class="relative group">
          <div
            ref="coursesTrackRef"
            @scroll="onCoursesScroll"
            class="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
          >
            <div
              v-for="(course, idx) in showcaseCourses"
              :key="course.id"
              class="relative w-[88%] sm:w-[68%] lg:w-[62%] shrink-0 snap-start rounded-xl overflow-hidden bg-[#171a20] h-[340px] sm:h-[420px] group/card"
            >
              <img
                :src="course.image"
                :alt="course.title"
                class="w-full h-full object-cover group-hover/card:scale-[1.03] transition-transform duration-700"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35"></div>

              <!-- Top-left Category Label -->
              <div class="absolute top-5 left-6 right-6 flex items-center justify-between">
                <span class="text-xs font-medium text-white/95 tracking-wide">
                  {{ course.category }}
                </span>
                <span class="text-xs font-semibold text-white bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-[4px]">
                  {{ course.price }}
                </span>
              </div>

              <!-- Bottom-left Title & Rectangular CTAs -->
              <div class="absolute bottom-6 left-6 right-6">
                <h3 class="text-2xl sm:text-3xl font-display font-semibold text-white tracking-tight mb-1.5 line-clamp-1">
                  {{ course.title }}
                </h3>
                <p class="text-xs sm:text-sm text-white/85 mb-5 max-w-xl line-clamp-2">
                  {{ course.subtitle }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <RouterLink
                    :to="course.link"
                    class="px-6 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    Ver Curso
                  </RouterLink>
                  <button
                    @click="openServiceModal({ title: { pt: course.title, en: course.title } })"
                    class="px-6 py-2 rounded-[4px] bg-white hover:bg-[#f4f4f4] text-[#171a20] text-xs sm:text-sm font-medium transition-colors"
                  >
                    Saber mais
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Track Arrow Buttons -->
          <button
            v-if="showcaseCourses.length > 1"
            @click="scrollCourses(courseSlide - 1)"
            aria-label="Curso anterior"
            class="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-[4px] bg-white/90 hover:bg-white text-[#171a20] items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <i class="pi pi-chevron-left text-xs"></i>
          </button>
          <button
            v-if="showcaseCourses.length > 1"
            @click="scrollCourses(courseSlide + 1)"
            aria-label="Próximo curso"
            class="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-[4px] bg-white/90 hover:bg-white text-[#171a20] items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <i class="pi pi-chevron-right text-xs"></i>
          </button>
        </div>

        <!-- Centered Carousel Dots (Screenshot 2 style) -->
        <div v-if="showcaseCourses.length > 1" class="flex justify-center items-center gap-2.5 mt-4">
          <button
            v-for="(c, i) in showcaseCourses"
            :key="c.id"
            @click="scrollCourses(i)"
            :aria-label="`Curso ${i + 1}`"
            class="w-2.5 h-2.5 rounded-full transition-colors"
            :class="courseSlide === i ? 'bg-[#171a20] dark:bg-white' : 'bg-[#d0d1d2] dark:bg-white/25 hover:bg-[#8e9094]'"
          ></button>
        </div>
      </div>
    </section>

    <!-- 3. TWO-COLUMN SPLIT PROMO CARDS (Screenshot 2: Inventário / Loja Tesla style) -->
    <section class="py-6 bg-white dark:bg-[#0a0a0c]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Card 1: Academia & Formações -->
          <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 min-h-[240px] border border-black/[0.04] dark:border-white/10">
            <div class="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 class="text-2xl sm:text-[28px] font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
                  Academia & Cursos
                </h3>
                <p class="text-sm text-[#393c41] dark:text-zinc-400 mt-2.5 leading-relaxed">
                  Encontre formações técnicas certificadas e workshops práticos disponíveis imediatamente.
                </p>
              </div>
              <div class="flex flex-wrap gap-3 mt-6">
                <RouterLink
                  to="/courses"
                  class="px-7 py-2.5 rounded-[4px] bg-white dark:bg-zinc-800 hover:bg-[#e8e8ea] dark:hover:bg-zinc-700 text-[#171a20] dark:text-white text-xs sm:text-sm font-medium border border-black/[0.08] dark:border-white/10 transition-colors"
                >
                  Ver Cursos
                </RouterLink>
                <a
                  href="#workshops"
                  class="px-7 py-2.5 rounded-[4px] bg-white dark:bg-zinc-800 hover:bg-[#e8e8ea] dark:hover:bg-zinc-700 text-[#171a20] dark:text-white text-xs sm:text-sm font-medium border border-black/[0.08] dark:border-white/10 transition-colors"
                >
                  Workshops
                </a>
              </div>
            </div>
            <div class="sm:col-span-5 h-52 sm:h-auto relative overflow-hidden">
              <img
                src="/images/courses/autocad.jpg"
                alt="Academia MUV"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <!-- Card 2: Loja MUV -->
          <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 min-h-[240px] border border-black/[0.04] dark:border-white/10">
            <div class="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 class="text-2xl sm:text-[28px] font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
                  Loja MUV
                </h3>
                <p class="text-sm text-[#393c41] dark:text-zinc-400 mt-2.5 leading-relaxed">
                  Adquira painéis solares, soluções de iluminação, inversores e equipamentos da marca MUV.
                </p>
              </div>
              <div class="flex flex-wrap gap-3 mt-6">
                <RouterLink
                  to="/vendas"
                  class="px-7 py-2.5 rounded-[4px] bg-white dark:bg-zinc-800 hover:bg-[#e8e8ea] dark:hover:bg-zinc-700 text-[#171a20] dark:text-white text-xs sm:text-sm font-medium border border-black/[0.08] dark:border-white/10 transition-colors"
                >
                  Comprar agora
                </RouterLink>
              </div>
            </div>
            <div class="sm:col-span-5 h-52 sm:h-auto relative overflow-hidden">
              <img
                src="/images/courses/pvsyst.jpg"
                alt="Loja MUV"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. SOLUTIONS & ENERGY CAROUSEL (Screenshot 3: Powerwall / Megapack style) -->
    <section id="solutions" class="py-10 bg-white dark:bg-[#0a0a0c]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-5 gap-3">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-1">
              MUV Engenharia & Energia
            </p>
            <h2 class="text-2xl sm:text-3xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
              Consultoria & Soluções Tecnológicas
            </h2>
          </div>
          <RouterLink
            to="/services"
            class="text-xs sm:text-sm font-medium text-[#393c41] dark:text-zinc-300 hover:text-[#3e6ae1] transition-colors inline-flex items-center gap-1.5"
          >
            Todos os serviços <i class="pi pi-arrow-right text-[11px]"></i>
          </RouterLink>
        </div>

        <div class="relative group">
          <div
            ref="servicesTrackRef"
            @scroll="onServicesScroll"
            class="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
          >
            <div
              v-for="(service, sIdx) in showcaseServices"
              :key="service._id || service.id"
              class="relative w-[88%] lg:w-[68%] shrink-0 snap-start rounded-xl overflow-hidden h-[400px] sm:h-[500px] bg-[#171a20] group/srv"
            >
              <img
                :src="service.displayImage"
                :alt="service.displayTitle"
                @error="onImageError($event, service.fallbackImage)"
                class="w-full h-full object-cover group-hover/srv:scale-[1.03] transition-transform duration-700"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"></div>

              <div class="absolute bottom-7 left-7 right-7">
                <h3 class="text-3xl sm:text-4xl font-display font-semibold text-white tracking-tight">
                  {{ service.displayTitle }}
                </h3>
                <p class="text-sm sm:text-base text-white/90 mt-1.5 mb-5 max-w-xl line-clamp-2">
                  {{ service.displayDescription }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <button
                    @click="openServiceModal(service)"
                    class="px-7 py-2.5 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    Solicite um orçamento
                  </button>
                  <RouterLink
                    to="/services"
                    class="px-7 py-2.5 rounded-[4px] bg-white hover:bg-[#f4f4f4] text-[#171a20] text-xs sm:text-sm font-medium transition-colors"
                  >
                    Saber mais
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Next/Prev Arrow Controls -->
          <button
            v-if="showcaseServices.length > 1"
            @click="scrollServices(serviceSlide - 1)"
            aria-label="Solução anterior"
            class="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-[4px] bg-white/90 hover:bg-white text-[#171a20] items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <i class="pi pi-chevron-left text-xs"></i>
          </button>
          <button
            v-if="showcaseServices.length > 1"
            @click="scrollServices(serviceSlide + 1)"
            aria-label="Próxima solução"
            class="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-[4px] bg-white/90 hover:bg-white text-[#171a20] items-center justify-center shadow-md"
          >
            <i class="pi pi-chevron-right text-xs"></i>
          </button>
        </div>

        <!-- Centered Dots -->
        <div v-if="showcaseServices.length > 1" class="flex justify-center items-center gap-2.5 mt-4">
          <button
            v-for="(s, i) in showcaseServices"
            :key="s._id || s.id || i"
            @click="scrollServices(i)"
            :aria-label="`Solução ${i + 1}`"
            class="w-2.5 h-2.5 rounded-full transition-colors"
            :class="serviceSlide === i ? 'bg-[#171a20] dark:bg-white' : 'bg-[#d0d1d2] dark:bg-white/25 hover:bg-[#8e9094]'"
          ></button>
        </div>
      </div>
    </section>

    <!-- 4B. MUV DIGITAL SYSTEMS & PLATFORMS SHOWCASE -->
    <section v-if="activeSystems.length > 0" id="systems" class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c] border-t border-black/[0.06] dark:border-white/10">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-1.5">
              Ecossistema Digital MUV
            </p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
              Sistemas & Plataformas Criadas pela MUV
            </h2>
            <p class="text-sm text-[#5c5e62] dark:text-zinc-400 mt-2 max-w-2xl">
              Soluções próprias de inteligência artificial, gestão estratégica, engenharia, IoT e educação em produção.
            </p>
          </div>
          <RouterLink
            to="/portifolio"
            class="btn btn-secondary text-xs shrink-0 self-start lg:self-auto"
          >
            Ver Portfólio Completo <i class="pi pi-arrow-right text-[11px]"></i>
          </RouterLink>
        </div>

        <!-- Category Pills -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button
            v-for="cat in systemCategories"
            :key="cat"
            @click="selectedSystemCategory = cat"
            class="px-4 py-1.5 rounded-[4px] text-xs font-medium transition-colors border"
            :class="selectedSystemCategory === cat
              ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
              : 'bg-[#f4f4f4] dark:bg-white/5 text-[#393c41] dark:text-zinc-300 border-black/[0.06] dark:border-white/10 hover:bg-black/5'"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Systems Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(sys, idx) in filteredSystems"
            :key="sys.link || sys.title || idx"
            class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/10 flex flex-col group transition-shadow duration-300 hover:shadow-lg"
          >
            <div @click="openSystemModal(sys)" class="relative h-48 overflow-hidden bg-[#171a20] cursor-pointer">
              <img
                :src="sys.image || fallbackServiceImages[idx % fallbackServiceImages.length]"
                :alt="sys.title"
                @error="onImageError($event, fallbackServiceImages[idx % fallbackServiceImages.length])"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
              <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span v-if="sys.category" class="px-2.5 py-1 rounded-[4px] bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider">
                  {{ sys.category }}
                </span>
                <span class="w-7 h-7 rounded-[4px] bg-white/90 text-[#171a20] flex items-center justify-center text-[11px] font-semibold">
                  {{ String(idx + 1).padStart(2, '0') }}
                </span>
              </div>
              <div v-if="sys.subtitle" class="absolute bottom-3.5 left-4 right-4">
                <p class="text-white/90 text-xs font-medium line-clamp-1">{{ sys.subtitle }}</p>
              </div>
            </div>

            <div class="p-6 flex flex-col flex-1">
              <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-2 leading-snug">
                {{ sys.title }}
              </h3>
              <p class="text-sm text-[#5c5e62] dark:text-zinc-400 leading-relaxed mb-4 flex-1 line-clamp-3">
                {{ sys.description }}
              </p>

              <div v-if="sys.tags && sys.tags.length" class="flex flex-wrap gap-1.5 mb-5">
                <span
                  v-for="tag in sys.tags.slice(0, 3)"
                  :key="tag"
                  class="px-2 py-0.5 rounded-[4px] bg-white dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-[10px] font-medium text-[#393c41] dark:text-zinc-300"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="flex items-center gap-2.5 pt-4 border-t border-black/[0.06] dark:border-white/10 mt-auto">
                <a
                  v-if="sys.link && sys.link !== '#'"
                  :href="sys.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 px-4 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  Aceder ao Sistema <i class="pi pi-external-link text-[10px]"></i>
                </a>
                <button
                  @click="openSystemModal(sys)"
                  class="px-4 py-2 rounded-[4px] bg-white dark:bg-zinc-800 hover:bg-black/5 dark:hover:bg-zinc-700 text-[#171a20] dark:text-white text-xs font-medium border border-black/[0.08] dark:border-white/10 transition-colors"
                >
                  Detalhes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. FEATURE STRIP (Minimalist Architectural Bar) -->
    <section class="py-10 border-y border-black/[0.06] dark:border-white/10 bg-[#f4f4f4] dark:bg-[#141416]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="feat in [
            { icon: 'pi pi-verified', title: 'Certificação Internacional', desc: 'Formação técnica reconhecida pelo mercado.' },
            { icon: 'pi pi-sun', title: 'Energia Sustentável', desc: 'Sistemas fotovoltaicos e eficiência energética.' },
            { icon: 'pi pi-users', title: 'Suporte Técnico', desc: 'Acompanhamento especializado em cada etapa.' },
            { icon: 'pi pi-book', title: 'Conteúdo Prático', desc: 'Projetos reais de engenharia e gestão.' }
          ]"
          :key="feat.title"
          class="flex items-start gap-3.5"
        >
          <i :class="feat.icon" class="text-[#3e6ae1] text-lg mt-0.5"></i>
          <div>
            <p class="text-sm font-semibold text-[#171a20] dark:text-white">{{ feat.title }}</p>
            <p class="text-xs text-[#5c5e62] dark:text-zinc-400 mt-0.5 leading-relaxed">{{ feat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. WORKSHOPS SECTION -->
    <section id="workshops" v-if="workshops.length > 0" class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-1.5">MUV Eventos</p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">Workshops Semanais</h2>
          </div>
          <RouterLink to="/courses" class="btn btn-secondary text-xs">
            Ver Todos Eventos <i class="pi pi-arrow-right text-[11px]"></i>
          </RouterLink>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="workshop in workshops"
            :key="workshop._id"
            class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.05] dark:border-white/10 flex flex-col group"
          >
            <div @click="openWorkshopImage(workshop)" class="cursor-pointer relative aspect-square w-full overflow-hidden bg-white dark:bg-black/30 flex items-center justify-center p-2">
              <img
                :src="workshop.image"
                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                :class="{ 'opacity-80 grayscale-[20%] group-hover:opacity-100 group-hover:grayscale-0': isWorkshopPast(workshop) }"
                loading="lazy"
              />
              <span
                class="absolute top-3 right-3 px-2.5 py-1 rounded-[4px] text-[10px] font-semibold uppercase tracking-wider shadow-sm"
                :class="isWorkshopPast(workshop)
                  ? 'bg-[#171a20]/85 text-white'
                  : 'bg-[#3e6ae1] text-white'"
              >
                {{ isWorkshopPast(workshop) ? 'Realizado' : 'Em breve' }}
              </span>
              <div class="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <i class="pi pi-search-plus text-3xl text-white"></i>
              </div>
            </div>
            <div class="p-6 flex-1 flex flex-col">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span
                  class="text-[11px] font-semibold uppercase tracking-wider"
                  :class="isWorkshopPast(workshop) ? 'text-[#5c5e62] dark:text-zinc-500' : 'text-[#3e6ae1]'"
                >
                  {{ new Date(workshop.date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }) }}
                </span>
                <span
                  v-if="isWorkshopPast(workshop)"
                  class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-black/[0.06] dark:bg-white/10 text-[#5c5e62] dark:text-zinc-400"
                >
                  Realizado
                </span>
              </div>
              <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-2">{{ workshop.title[locale] }}</h3>
              <p class="text-[#5c5e62] dark:text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2">{{ workshop.description[locale] }}</p>

              <div class="flex items-center justify-between mt-auto pt-4 border-t border-black/[0.06] dark:border-white/10">
                <div class="flex items-center gap-1.5 text-[#5c5e62] dark:text-zinc-400 text-xs">
                  <i class="pi pi-map-marker text-[11px]"></i>
                  <span>{{ workshop.location[locale] }}</span>
                </div>
                <span
                  v-if="isWorkshopPast(workshop)"
                  class="px-4 py-1.5 rounded-[4px] bg-black/[0.08] dark:bg-white/10 text-[#5c5e62] dark:text-zinc-400 text-xs font-medium cursor-default"
                >
                  Realizado
                </span>
                <a
                  v-else
                  :href="workshop.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-4 py-1.5 rounded-[4px] bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  Inscrever
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. ABOUT / IDENTITY & STATS -->
    <section id="about" class="py-16 lg:py-24 bg-[#f4f4f4] dark:bg-[#141416] border-y border-black/[0.06] dark:border-white/10">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div class="lg:col-span-6">
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-2">A Nossa Identidade</p>
            <h2 class="text-3xl sm:text-5xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight leading-tight">
              {{ aboutUs.title }}
            </h2>
            <p class="text-[#393c41] dark:text-zinc-300 text-base mt-5 leading-relaxed whitespace-pre-line">
              {{ aboutUs.description }}
            </p>

            <div class="grid sm:grid-cols-2 gap-4 mt-8">
              <div class="bg-white dark:bg-[#0a0a0c] p-6 rounded-lg border border-black/[0.06] dark:border-white/10">
                <h3 class="text-sm font-semibold text-[#171a20] dark:text-white mb-2 flex items-center gap-2">
                  <i class="pi pi-compass text-[#3e6ae1]"></i> Missão
                </h3>
                <p class="text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed whitespace-pre-line">{{ aboutUs.mission }}</p>
              </div>
              <div class="bg-white dark:bg-[#0a0a0c] p-6 rounded-lg border border-black/[0.06] dark:border-white/10">
                <h3 class="text-sm font-semibold text-[#171a20] dark:text-white mb-2 flex items-center gap-2">
                  <i class="pi pi-eye text-[#3e6ae1]"></i> Visão
                </h3>
                <p class="text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed whitespace-pre-line">{{ aboutUs.vision }}</p>
              </div>
            </div>

            <div class="flex flex-wrap gap-2 mt-6">
              <span
                v-for="val in aboutUs.values"
                :key="val"
                class="px-3 py-1 rounded-[4px] bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 text-xs font-medium text-[#171a20] dark:text-zinc-200"
              >
                {{ val }}
              </span>
            </div>
          </div>

          <div class="lg:col-span-6 space-y-6">
            <div class="rounded-xl overflow-hidden aspect-video border border-black/[0.06] dark:border-white/10 shadow-sm">
              <img :src="aboutUs.image" alt="MUV Engenharia" class="w-full h-full object-cover" loading="lazy" />
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div
                v-for="stat in stats"
                :key="stat.key"
                class="bg-white dark:bg-[#0a0a0c] p-5 rounded-lg border border-black/[0.06] dark:border-white/10 text-center"
              >
                <div class="text-2xl sm:text-3xl font-display font-semibold text-[#171a20] dark:text-white">{{ stat.value }}</div>
                <div class="text-xs text-[#5c5e62] dark:text-zinc-400 mt-1">{{ t(`home.stats.${stat.key}`) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. PARTNERS INFINITE SCROLL -->
    <section v-if="partners.length > 0" class="py-12 border-b border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#0a0a0c] relative overflow-hidden">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-8 text-center">
        <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400">
          Parceiros & Clientes Institucionais
        </p>
      </div>
      <div class="flex overflow-hidden group w-full">
        <div class="animate-scroll shrink-0 flex gap-16 min-w-full items-center justify-around group-hover:[animation-play-state:paused] px-8">
          <div v-for="(p, i) in partners" :key="'A' + i" class="w-36 h-14 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all flex items-center justify-center">
            <img v-if="p.image" :src="p.image" :alt="p.name" class="max-w-full max-h-full object-contain" />
            <span v-else class="text-base font-semibold text-[#171a20] dark:text-white">{{ p.name }}</span>
          </div>
        </div>
        <div class="animate-scroll shrink-0 flex gap-16 min-w-full items-center justify-around group-hover:[animation-play-state:paused] px-8" aria-hidden="true">
          <div v-for="(p, i) in partners" :key="'B' + i" class="w-36 h-14 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all flex items-center justify-center">
            <img v-if="p.image" :src="p.image" :alt="p.name" class="max-w-full max-h-full object-contain" />
            <span v-else class="text-base font-semibold text-[#171a20] dark:text-white">{{ p.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. FEATURED TEAM -->
    <section class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-1.5">
              {{ t('home.team.title') }}
            </p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
              {{ t('home.team.subtitle') }}
            </h2>
          </div>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="member in team"
            :key="member.id"
            class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.05] dark:border-white/10 group"
          >
            <div class="aspect-square overflow-hidden bg-zinc-200 dark:bg-zinc-900">
              <img
                :src="member.image"
                :alt="t(`home.team.members.${member.id}.name`)"
                class="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div class="p-6">
              <h3 class="text-lg font-semibold text-[#171a20] dark:text-white">
                {{ t(`home.team.members.${member.id}.name`) }}
              </h3>
              <p class="text-xs font-medium text-[#3e6ae1] mt-1 mb-3">
                {{ t(`home.team.members.${member.id}.role`) }}
              </p>
              <p class="text-sm text-[#5c5e62] dark:text-zinc-400 leading-relaxed">
                {{ t(`home.team.members.${member.id}.bio`) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. YOUTUBE SHORTS (MUV em Ação) -->
    <section v-if="loading || activeShorts.length > 0" class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c] border-t border-black/[0.06] dark:border-white/10">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-1.5">YouTube Shorts</p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
              MUV em Vídeo
            </h2>
          </div>
          <div class="flex items-center gap-2.5">
            <button
              v-if="activeShorts.length > 3"
              @click="scrollShorts(-1)"
              aria-label="Shorts anteriores"
              class="w-9 h-9 rounded-[4px] bg-[#f4f4f4] dark:bg-white/10 hover:bg-black/10 text-[#171a20] dark:text-white flex items-center justify-center transition-colors"
            >
              <i class="pi pi-chevron-left text-xs"></i>
            </button>
            <button
              v-if="activeShorts.length > 3"
              @click="scrollShorts(1)"
              aria-label="Próximos shorts"
              class="w-9 h-9 rounded-[4px] bg-[#f4f4f4] dark:bg-white/10 hover:bg-black/10 text-[#171a20] dark:text-white flex items-center justify-center transition-colors"
            >
              <i class="pi pi-chevron-right text-xs"></i>
            </button>
            <a
              href="https://www.youtube.com/@Muvmoza/shorts"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary text-xs"
            >
              <i class="pi pi-youtube text-red-600"></i> Ver Canal
            </a>
          </div>
        </div>

        <div
          v-if="loading && activeShorts.length === 0"
          class="flex items-center justify-center gap-3 py-16 text-[#5c5e62] dark:text-zinc-400"
        >
          <i class="pi pi-spin pi-spinner text-2xl text-[#3e6ae1]"></i>
          <span class="text-sm font-medium">A carregar vídeos...</span>
        </div>

        <div
          v-else
          ref="shortsTrackRef"
          class="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          <div
            v-for="short in activeShorts"
            :key="short.key"
            class="w-[260px] sm:w-[290px] shrink-0 snap-start flex flex-col"
          >
            <div class="relative aspect-[9/16] rounded-xl overflow-hidden bg-[#171a20] border border-black/[0.08] dark:border-white/10 shadow-sm">
              <div
                v-if="!loadedShortKeys[short.key]"
                class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#171a20] text-zinc-300 pointer-events-none"
              >
                <i class="pi pi-spin pi-spinner text-2xl text-white"></i>
                <span class="text-xs font-medium">A processar...</span>
              </div>
              <iframe
                :src="short.embedUrl"
                :title="short.title || 'MUV Academy YouTube Short'"
                class="w-full h-full border-0 relative z-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                @load="markShortLoaded(short.key)"
              ></iframe>
            </div>
            <div v-if="short.title" class="mt-2.5 flex items-center justify-between gap-2 px-1">
              <p class="text-sm font-medium text-[#171a20] dark:text-white truncate">{{ short.title }}</p>
              <a
                :href="short.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs text-[#5c5e62] hover:text-[#3e6ae1] shrink-0"
                title="Abrir no YouTube"
              >
                <i class="pi pi-external-link text-[11px]"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. GALERIA DO CAMPO -->
    <section v-if="galleryPhotos.length > 0" class="py-16 lg:py-24 bg-[#f4f4f4] dark:bg-[#141416] border-t border-black/[0.06] dark:border-white/10">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-1.5">MUV no Terreno</p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
              Galeria do Campo
            </h2>
          </div>
          <RouterLink to="/portifolio" class="btn btn-secondary bg-white dark:bg-zinc-800 text-xs">
            Ver Portfólio Completo <i class="pi pi-arrow-right text-[11px]"></i>
          </RouterLink>
        </div>

        <div class="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          <div
            v-for="photo in galleryPhotos"
            :key="photo._id"
            @click="openGalleryPhoto(photo)"
            class="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer bg-white dark:bg-zinc-900 border border-black/[0.05] dark:border-white/10"
          >
            <img
              :src="photo.image"
              :alt="photo.title || 'Foto do campo'"
              class="w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <span v-if="photo.category" class="self-start mb-1.5 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#3e6ae1] text-white rounded-[4px]">
                {{ galleryCategories[photo.category] || photo.category }}
              </span>
              <p v-if="photo.title" class="text-white font-semibold text-sm leading-tight">{{ photo.title }}</p>
              <p v-if="photo.location" class="text-white/75 text-xs flex items-center gap-1 mt-0.5">
                <i class="pi pi-map-marker text-[9px]"></i> {{ photo.location }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. MINIMALIST DARK CTA SECTION -->
    <section class="py-20 bg-[#171a20] text-white text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 class="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight mb-4">
          {{ t('home.cta.title') }}
        </h2>
        <p class="text-sm sm:text-base text-white/75 mb-8 max-w-xl mx-auto leading-relaxed">
          {{ t('home.cta.subtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-3.5">
          <RouterLink
            to="/register"
            class="px-8 py-2.5 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-sm font-medium transition-colors"
          >
            {{ t('home.cta.button') }}
          </RouterLink>
          <button
            @click="openServiceModal({ title: { pt: 'Consultoria Geral', en: 'General Consultancy' } })"
            class="px-8 py-2.5 rounded-[4px] bg-white hover:bg-[#f4f4f4] text-[#171a20] text-sm font-medium transition-colors"
          >
            Solicitar Consultoria
          </button>
        </div>
      </div>
    </section>

    <!-- FLOATING STICKY BOTTOM ACTION BAR (Tesla "Marcar um teste drive" inspired) -->
    <div class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden sm:block">
      <button
        @click="openServiceModal({ title: { pt: 'Consultoria & Orçamento MUV', en: 'MUV Consultancy & Quote' } })"
        class="bg-white/95 dark:bg-[#141416]/95 backdrop-blur-md border border-black/15 dark:border-white/15 shadow-lg rounded-[4px] px-6 py-2.5 flex items-center gap-2.5 text-sm font-medium text-[#171a20] dark:text-white hover:bg-[#f4f4f4] dark:hover:bg-white/10 transition-all"
      >
        <i class="pi pi-bolt text-[#3e6ae1] text-sm"></i>
        <span>Solicitar Consultoria</span>
      </button>
    </div>

    <!-- MODALS -->
    <ServiceRequestModal
      v-model:visible="showServiceModal"
      :service="selectedService"
    />

    <!-- System Detail Modal -->
    <Dialog
      v-model:visible="showSystemModal"
      modal
      dismissableMask
      :header="selectedSystem?.title"
      class="w-full max-w-2xl bg-white dark:bg-[#141416] overflow-hidden p-0"
      contentClass="!p-0 overflow-hidden"
    >
      <div v-if="selectedSystem" class="bg-white dark:bg-[#141416]">
        <div class="h-56 w-full relative overflow-hidden bg-[#171a20]">
          <img :src="selectedSystem.image" :alt="selectedSystem.title" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"></div>
          <div class="absolute bottom-4 left-6 right-6">
            <span v-if="selectedSystem.category" class="px-2.5 py-1 rounded-[4px] bg-[#3e6ae1] text-white text-[10px] font-semibold uppercase tracking-wider inline-block mb-2">
              {{ selectedSystem.category }}
            </span>
            <p v-if="selectedSystem.subtitle" class="text-white/90 text-sm font-medium">{{ selectedSystem.subtitle }}</p>
          </div>
        </div>
        <div class="p-6 sm:p-8">
          <h3 class="text-xl font-display font-semibold text-[#171a20] dark:text-white mb-3">{{ selectedSystem.title }}</h3>
          <p class="text-sm text-[#5c5e62] dark:text-zinc-300 leading-relaxed mb-6">{{ selectedSystem.description }}</p>
          <div v-if="selectedSystem.tags && selectedSystem.tags.length" class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="tag in selectedSystem.tags"
              :key="tag"
              class="px-2.5 py-1 rounded-[4px] bg-[#f4f4f4] dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-xs font-medium text-[#171a20] dark:text-zinc-300"
            >
              {{ tag }}
            </span>
          </div>
          <div class="flex flex-wrap gap-3">
            <a
              v-if="selectedSystem.link && selectedSystem.link !== '#'"
              :href="selectedSystem.link"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary text-sm"
            >
              Abrir Plataforma <i class="pi pi-external-link text-xs"></i>
            </a>
            <button
              @click="showSystemModal = false; openServiceModal({ title: { pt: `Demo / Proposta: ${selectedSystem.title}`, en: selectedSystem.title } })"
              class="btn btn-secondary text-sm"
            >
              Solicitar Demonstração
            </button>
          </div>
        </div>
      </div>
    </Dialog>

    <!-- Workshop Image Preview Modal -->
    <Dialog
      v-model:visible="showWorkshopImageModal"
      modal
      :header="selectedWorkshopImage?.title?.[locale]"
      class="p-fluid w-full max-w-4xl bg-surface-dark border-none"
      :style="{ borderRadius: '12px', overflow: 'hidden' }"
      contentClass="p-0 border-none bg-transparent flex flex-col"
      headerClass="bg-[#141416] text-white border-b border-white/10 p-5"
    >
      <div v-if="selectedWorkshopImage" class="flex flex-col h-full">
        <div class="w-full bg-black flex items-center justify-center p-4 h-[65vh]">
          <img :src="selectedWorkshopImage.image" class="w-full h-full object-contain" />
        </div>
        <div class="p-6 bg-[#141416] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div class="max-w-xl">
            <p class="text-white font-semibold text-base mb-1">{{ selectedWorkshopImage.title?.[locale] }}</p>
            <p class="text-zinc-400 text-xs mb-2">{{ selectedWorkshopImage.location?.[locale] }} &nbsp;|&nbsp; {{ new Date(selectedWorkshopImage.date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }) }}</p>
            <p v-if="selectedWorkshopImage.description?.[locale]" class="text-zinc-300 text-xs leading-relaxed">{{ selectedWorkshopImage.description[locale] }}</p>
          </div>
          <span
            v-if="isWorkshopPast(selectedWorkshopImage)"
            class="px-5 py-2.5 rounded-[4px] bg-white/10 text-zinc-300 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0"
          >
            Evento Realizado
          </span>
          <a v-else :href="selectedWorkshopImage.link" target="_blank" rel="noopener noreferrer" class="btn btn-primary whitespace-nowrap shrink-0">
            Inscrever-se Agora <i class="pi pi-arrow-up-right text-xs"></i>
          </a>
        </div>
      </div>
    </Dialog>

    <!-- Gallery Photo Lightbox Modal -->
    <Dialog
      v-model:visible="showGalleryModal"
      modal
      dismissableMask
      class="p-0 overflow-hidden bg-surface-dark border-none w-full max-w-4xl mx-4"
      contentClass="p-0 overflow-hidden"
      :showHeader="false"
    >
      <div v-if="selectedGalleryPhoto" class="relative">
        <button
          @click="showGalleryModal = false"
          class="absolute top-4 right-4 z-50 w-9 h-9 rounded-[4px] bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
        >
          <i class="pi pi-times text-xs"></i>
        </button>

        <div class="bg-black flex items-center justify-center" style="min-height: 50vh; max-height: 80vh;">
          <img
            :src="selectedGalleryPhoto.image"
            :alt="selectedGalleryPhoto.title"
            class="max-w-full max-h-[80vh] object-contain"
          />
        </div>

        <div v-if="selectedGalleryPhoto.title || selectedGalleryPhoto.description || selectedGalleryPhoto.location" class="p-5 bg-[#141416] border-t border-white/10">
          <div class="flex items-center gap-2 mb-1.5">
            <span v-if="selectedGalleryPhoto.category" class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#3e6ae1] text-white rounded-[4px]">
              {{ galleryCategories[selectedGalleryPhoto.category] || selectedGalleryPhoto.category }}
            </span>
            <span v-if="selectedGalleryPhoto.location" class="text-xs text-zinc-400 flex items-center gap-1">
              <i class="pi pi-map-marker text-[9px]"></i> {{ selectedGalleryPhoto.location }}
            </span>
          </div>
          <h3 v-if="selectedGalleryPhoto.title" class="text-white font-semibold text-base mb-1">{{ selectedGalleryPhoto.title }}</h3>
          <p v-if="selectedGalleryPhoto.description" class="text-zinc-400 text-sm leading-relaxed">{{ selectedGalleryPhoto.description }}</p>
        </div>
      </div>
    </Dialog>

    <!-- Floating Promotional Card for Active Events -->
    <EventPromoCard :events="workshops" @preview="openWorkshopImage" />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.7s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}

.animate-scroll {
  animation: scroll 35s linear infinite;
}
</style>
