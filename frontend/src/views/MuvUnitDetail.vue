<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { findMuvUnitBySlug, getAllMuvUnits } from '@/data/muvUnitsData'
import { useSiteContent } from '@/composables/useSiteContent'
import Dialog from 'primevue/dialog'

const route = useRoute()
const {
  muvGroupPillars,
  muvUnitsOverrides,
  workPortfolioSections,
  publicWorkDocuments,
  loadSiteContent
} = useSiteContent()

const showImageModal = ref(false)
const selectedImageItem = ref(null)

const openImageModal = (work) => {
  if (!work?.image) return
  selectedImageItem.value = work
  showImageModal.value = true
}

const unit = computed(() =>
  findMuvUnitBySlug(
    route.params.slug,
    muvGroupPillars.value,
    muvUnitsOverrides.value,
    workPortfolioSections.value,
    publicWorkDocuments.value
  )
)

const siblingUnits = computed(() => {
  if (!unit.value) return []
  return getAllMuvUnits(
    muvGroupPillars.value,
    muvUnitsOverrides.value,
    workPortfolioSections.value,
    publicWorkDocuments.value
  ).filter((u) => u.pillarId === unit.value.pillarId && u.slug !== unit.value.slug)
})

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

onMounted(() => {
  scrollToTop()
  loadSiteContent()
})
watch(() => route.params.slug, scrollToTop)
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-[#0a0a0c]">
    <template v-if="unit">
      <!-- Hero Banner -->
      <section class="relative py-20 lg:py-28 bg-[#171a20] text-white overflow-hidden">
        <img
          :src="unit.banner"
          :alt="unit.name"
          class="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30"></div>

        <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          <RouterLink
            to="/#muv-group"
            class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/75 hover:text-white mb-6 transition-colors"
          >
            <i class="pi pi-arrow-left text-[11px]"></i>
            Voltar ao MUV GROUP
          </RouterLink>

          <div class="max-w-3xl">
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#3e6ae1] text-white text-[11px] font-semibold uppercase tracking-widest mb-4">
              <i :class="unit.pillarIcon" class="text-xs"></i>
              {{ unit.pillarTitle }}
            </span>

            <h1 class="text-3xl sm:text-5xl lg:text-6xl font-display font-semibold text-white tracking-tight leading-tight mb-5">
              {{ unit.name }}
            </h1>

            <p class="text-white/85 text-base sm:text-lg leading-relaxed mb-8">
              {{ unit.description }}
            </p>

            <div class="flex flex-wrap gap-3">
              <RouterLink :to="unit.ctaLink" class="btn btn-primary text-sm px-7">
                {{ unit.ctaLabel }}
              </RouterLink>
              <RouterLink
                to="/portifolio"
                class="px-6 py-2.5 rounded-[4px] bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/20 transition-colors"
              >
                Ver Portefólio Completo
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <section class="py-14 lg:py-20">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-14">
          <!-- Áreas de Actuação & Capacidades -->
          <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-2xl p-6 sm:p-8 border border-black/[0.06] dark:border-white/10">
            <p class="text-xs font-semibold uppercase tracking-widest text-[#3e6ae1] mb-2">
              Âmbito &amp; Soluções
            </p>
            <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-6">
              O que desenvolvemos em {{ unit.name }}
            </h2>
            <div class="grid md:grid-cols-3 gap-4">
              <div
                v-for="(item, idx) in unit.highlights"
                :key="idx"
                class="bg-white dark:bg-[#191a1f] rounded-xl p-5 border border-black/[0.06] dark:border-white/10 flex items-start gap-3"
              >
                <div class="w-8 h-8 rounded-lg bg-[#eef3fd] dark:bg-[#3e6ae1]/15 text-[#3e6ae1] flex items-center justify-center shrink-0">
                  <i class="pi pi-check text-xs"></i>
                </div>
                <p class="text-sm text-[#171a20] dark:text-zinc-200 leading-relaxed">
                  {{ item }}
                </p>
              </div>
            </div>
          </div>

          <!-- Sistemas & Plataformas Relacionadas -->
          <div v-if="unit.relatedSystems.length > 0">
            <div class="mb-6">
              <p class="text-xs font-semibold uppercase tracking-widest text-[#3e6ae1] mb-1">
                Plataformas &amp; Tecnologia MUV
              </p>
              <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white">
                Sistemas Desenvolvidos
              </h2>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div
                v-for="sys in unit.relatedSystems"
                :key="sys.title"
                class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/10 flex flex-col"
              >
                <div class="h-44 overflow-hidden bg-[#171a20] relative">
                  <img :src="sys.image" :alt="sys.title" class="w-full h-full object-cover" loading="lazy" />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <span class="absolute bottom-3 left-4 text-[11px] font-semibold text-white/90">
                    {{ sys.category }}
                  </span>
                </div>
                <div class="p-5 flex flex-col flex-grow">
                  <h3 class="text-base font-semibold text-[#171a20] dark:text-white mb-2">
                    {{ sys.title }}
                  </h3>
                  <p class="text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed mb-4 flex-grow">
                    {{ sys.description }}
                  </p>
                  <a
                    v-if="sys.link && sys.link !== '#'"
                    :href="sys.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium transition-colors"
                  >
                    Aceder à Plataforma <i class="pi pi-external-link text-[10px]"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Trabalhos Realizados Relacionados -->
          <div v-if="unit.relatedWorks.length > 0">
            <div class="mb-6">
              <p class="text-xs font-semibold uppercase tracking-widest text-[#3e6ae1] mb-1">
                Experiência Comprovada
              </p>
              <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white">
                Trabalhos Realizados &amp; Consultorias
              </h2>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div
                v-for="work in unit.relatedWorks"
                :key="work.title"
                class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/10 flex flex-col"
              >
                <div
                  v-if="work.image"
                  @click="openImageModal(work)"
                  class="group relative h-56 overflow-hidden bg-[#171a20] cursor-pointer"
                  title="Clique para ampliar a imagem"
                >
                  <img
                    :src="work.image"
                    :alt="work.title"
                    class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                  />
                  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span class="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-medium inline-flex items-center gap-1.5">
                      <i class="pi pi-search-plus text-xs"></i> Ampliar imagem
                    </span>
                  </div>
                </div>
                <div class="p-6">
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-[#3e6ae1]">
                    {{ work.category }}
                  </span>
                  <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mt-1 mb-2">
                    {{ work.title }}
                  </h3>
                  <p v-if="work.client" class="text-xs font-medium text-[#5c5e62] dark:text-zinc-300 mb-2">
                    {{ work.client }}
                  </p>
                  <p class="text-xs sm:text-sm text-[#5c5e62] dark:text-zinc-400 leading-relaxed">
                    {{ work.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Documentos Públicos Relacionados -->
          <div v-if="unit.relatedDocs.length > 0">
            <div class="mb-6">
              <p class="text-xs font-semibold uppercase tracking-widest text-[#3e6ae1] mb-1">
                Documentação &amp; Comprovativos
              </p>
              <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white">
                Cartas Abonatórias &amp; Relatórios (PDF)
              </h2>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div
                v-for="doc in unit.relatedDocs"
                :key="doc.id"
                class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-5 border border-black/[0.06] dark:border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <i class="pi pi-file-pdf text-red-500 text-xl"></i>
                    <span class="text-[10px] font-semibold uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400">
                      {{ doc.category }}
                    </span>
                  </div>
                  <h3 class="text-sm font-semibold text-[#171a20] dark:text-white mb-1.5">
                    {{ doc.title }}
                  </h3>
                  <p class="text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed mb-4">
                    {{ doc.description }}
                  </p>
                </div>
                <a
                  :href="doc.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white text-xs font-medium transition-colors"
                >
                  <i class="pi pi-external-link text-xs"></i> Abrir PDF
                </a>
              </div>
            </div>
          </div>

          <!-- Especialistas Associados -->
          <div
            v-if="unit.trainers.length > 0"
            class="bg-[#f4f4f4] dark:bg-[#141416] rounded-2xl p-6 sm:p-8 border border-black/[0.06] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <p class="text-xs font-semibold uppercase tracking-widest text-[#3e6ae1] mb-1">
                Equipa Técnica &amp; Formadores
              </p>
              <h3 class="text-lg font-display font-semibold text-[#171a20] dark:text-white">
                Especialistas de Referência: {{ unit.trainers.join(', ') }}
              </h3>
            </div>
            <RouterLink
              to="/about#equipa"
              class="px-5 py-2.5 rounded-[4px] bg-white dark:bg-[#191a1f] border border-black/[0.08] dark:border-white/10 text-xs font-semibold text-[#171a20] dark:text-white hover:border-[#3e6ae1] transition-colors shrink-0"
            >
              Conhecer Toda a Equipa
            </RouterLink>
          </div>

          <!-- Outras Unidades da Mesma Divisão -->
          <div v-if="siblingUnits.length > 0" class="pt-8 border-t border-black/[0.06] dark:border-white/10">
            <h3 class="text-lg font-display font-semibold text-[#171a20] dark:text-white mb-4">
              Outras unidades em {{ unit.pillarTitle }}
            </h3>
            <div class="flex flex-wrap gap-2.5">
              <RouterLink
                v-for="sib in siblingUnits"
                :key="sib.slug"
                :to="`/grupo/${sib.slug}`"
                class="px-4 py-2 rounded-lg bg-[#f4f4f4] dark:bg-[#141416] hover:bg-[#eef3fd] dark:hover:bg-[#3e6ae1]/20 border border-black/[0.06] dark:border-white/10 text-xs sm:text-sm font-medium text-[#171a20] dark:text-zinc-200 transition-colors"
              >
                {{ sib.name }}
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
    </template>

    <!-- Not Found Fallback -->
    <section v-else class="py-24 text-center px-4">
      <i class="pi pi-compass text-4xl text-[#3e6ae1] mb-4"></i>
      <h1 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-2">
        Unidade não encontrada
      </h1>
      <p class="text-sm text-[#5c5e62] dark:text-zinc-400 mb-6">
        A página solicitada não existe ou foi movida.
      </p>
      <RouterLink to="/" class="btn btn-primary text-sm px-6">
        Voltar ao Início
      </RouterLink>
    </section>

    <!-- Full Image Lightbox Modal -->
    <Dialog
      v-model:visible="showImageModal"
      modal
      dismissableMask
      :header="selectedImageItem?.title"
      class="w-full max-w-5xl bg-white dark:bg-[#141416] overflow-hidden p-0"
      contentClass="!p-0 overflow-hidden"
    >
      <div v-if="selectedImageItem" class="bg-[#0e0e11] flex flex-col">
        <div class="flex items-center justify-center p-2 sm:p-4 max-h-[82vh] overflow-auto">
          <img
            :src="selectedImageItem.image"
            :alt="selectedImageItem.title"
            class="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-lg"
          />
        </div>
      </div>
    </Dialog>
  </div>
</template>
