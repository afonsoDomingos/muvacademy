<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { MUV_GROUP_META } from '@/data/aboutData'
import { toSlug } from '@/data/muvUnitsData'
import { useSiteContent } from '@/composables/useSiteContent'

const { muvGroupPillars, loadSiteContent } = useSiteContent()
const showSchools = ref(false)

onMounted(() => {
  loadSiteContent()
})

const getPillar = (id) => muvGroupPillars.value.find((p) => p.id === id) || { items: [] }

const strategicDivisions = computed(() => [
  {
    id: 'tecnologia',
    label: 'MUV TECHNOLOGY',
    subtitle: 'Tecnologia & Transformação Digital',
    icon: 'pi pi-microchip-ai',
    headerClass: 'from-[#1e4e8c] to-[#2563eb]',
    accentText: 'text-[#2563eb] dark:text-[#60a5fa]',
    accentDot: 'bg-[#2563eb]',
    items: getPillar('tecnologia').items || []
  },
  {
    id: 'engenharia',
    label: 'MUV ENGINEERING',
    subtitle: 'Engenharia, Energia & Indústria',
    icon: 'pi pi-bolt',
    headerClass: 'from-[#8c6a2b] to-[#b4832c]',
    accentText: 'text-[#9c7225] dark:text-[#fbbf24]',
    accentDot: 'bg-[#b4832c]',
    items: getPillar('engenharia').items || []
  },
  {
    id: 'financas',
    label: 'MUV BUSINESS',
    subtitle: 'Finanças & Gestão Empresarial',
    icon: 'pi pi-chart-line',
    headerClass: 'from-[#185c49] to-[#10b981]',
    accentText: 'text-[#185c49] dark:text-[#34d399]',
    accentDot: 'bg-[#10b981]',
    items: getPillar('financas').items || []
  },
  {
    id: 'inovacao',
    label: 'MUV SMART SOLUTIONS',
    subtitle: 'Soluções Inteligentes & Inovação',
    icon: 'pi pi-sparkles',
    headerClass: 'from-[#753c4a] to-[#a84a60]',
    accentText: 'text-[#8c4355] dark:text-[#fb7185]',
    accentDot: 'bg-[#a84a60]',
    items: getPillar('inovacao').items || []
  }
])

const educationItems = computed(() => getPillar('educacao').items || [])
const specializedSchools = computed(() => getPillar('escolas').items || [])
const commercialProducts = computed(() => getPillar('produtos').items || [])
const associatedInitiatives = computed(() => getPillar('associadas').items || [])
</script>

<template>
  <section
    id="muv-group"
    class="py-16 lg:py-24 bg-[#f8f9fb] dark:bg-[#0c0d10] border-t border-black/[0.06] dark:border-white/10"
  >
    <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
      <!-- Section Heading -->
      <div class="text-center max-w-3xl mx-auto mb-12">
        <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight mb-3">
          Estrutura Organizacional &amp; Ecossistema
        </h2>
        <p class="text-[#5c5e62] dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
          {{ MUV_GROUP_META.tagline }}
        </p>
      </div>

      <!-- Org Chart Container -->
      <div class="relative">
        <!-- 1. Holding Root Node -->
        <div class="flex justify-center">
          <div class="w-full max-w-md bg-white dark:bg-[#141416] text-[#171a20] dark:text-white rounded-xl px-6 py-3.5 text-center shadow-sm border border-black/[0.08] dark:border-white/10 relative">
            <h3 class="text-xl sm:text-2xl font-display font-bold tracking-wide text-[#171a20] dark:text-white">
              MUV GROUP
            </h3>
            <p class="text-xs text-[#5c5e62] dark:text-zinc-400 mt-0.5">
              MUV Educação &amp; Engenharia, Lda.
            </p>
          </div>
        </div>

        <!-- Tree Connector Lines (Desktop) -->
        <div class="hidden lg:flex flex-col items-center">
          <div class="w-px h-7 bg-black/15 dark:bg-white/20"></div>
          <div class="w-3/4 h-px bg-black/15 dark:bg-white/20"></div>
          <div class="w-3/4 grid grid-cols-4">
            <div class="flex justify-center"><div class="w-px h-6 bg-black/15 dark:bg-white/20"></div></div>
            <div class="flex justify-center"><div class="w-px h-6 bg-black/15 dark:bg-white/20"></div></div>
            <div class="flex justify-center"><div class="w-px h-6 bg-black/15 dark:bg-white/20"></div></div>
            <div class="flex justify-center"><div class="w-px h-6 bg-black/15 dark:bg-white/20"></div></div>
          </div>
        </div>
        <div class="lg:hidden flex justify-center">
          <div class="w-px h-6 bg-black/15 dark:bg-white/20"></div>
        </div>

        <!-- 2. Four Strategic Divisions Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="div in strategicDivisions"
            :key="div.id"
            class="bg-white dark:bg-[#141416] rounded-2xl overflow-hidden border border-black/[0.07] dark:border-white/10 shadow-sm hover:shadow-md transition-shadow flex flex-col"
          >
            <!-- Colored Division Header -->
            <div :class="`bg-gradient-to-r ${div.headerClass}`" class="px-5 py-4 text-white">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-display font-bold tracking-wider uppercase">
                  {{ div.label }}
                </span>
                <i :class="div.icon" class="text-sm opacity-90"></i>
              </div>
              <p class="text-[11px] text-white/80 mt-0.5">
                {{ div.subtitle }}
              </p>
            </div>

            <!-- Units List -->
            <div class="p-4 space-y-2 flex-grow">
              <RouterLink
                v-for="item in div.items"
                :key="item.name"
                :to="`/grupo/${toSlug(item.name)}`"
                class="group block w-full text-left px-3 py-2.5 rounded-lg border bg-[#fafafa] dark:bg-[#191a1f] border-black/[0.05] dark:border-white/[0.06] hover:bg-[#f0f4ff] dark:hover:bg-white/10 hover:border-[#3e6ae1]/35 transition-all"
              >
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span :class="div.accentDot" class="w-1.5 h-1.5 rounded-full shrink-0"></span>
                    <span class="text-xs sm:text-[13px] font-semibold text-[#171a20] dark:text-white group-hover:text-[#3e6ae1] transition-colors truncate">
                      {{ item.name }}
                    </span>
                  </div>
                  <i class="pi pi-arrow-right text-[10px] text-[#5c5e62] dark:text-zinc-400 group-hover:text-[#3e6ae1] group-hover:translate-x-0.5 shrink-0 transition-all"></i>
                </div>
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- Connector to 5th Division -->
        <div class="flex justify-center">
          <div class="w-px h-7 bg-black/15 dark:bg-white/20"></div>
        </div>

        <!-- 3. Full-Width 5th Division: MUV EDUCATION & RESEARCH -->
        <div class="bg-white dark:bg-[#141416] rounded-2xl overflow-hidden border border-black/[0.07] dark:border-white/10 shadow-sm">
          <div class="bg-gradient-to-r from-[#4b3f72] via-[#5b4b8a] to-[#4b3f72] px-6 py-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <i class="pi pi-book text-sm"></i>
              <span class="text-xs sm:text-sm font-display font-bold tracking-wider uppercase">
                MUV EDUCATION &amp; RESEARCH
              </span>
            </div>
            <span class="text-[11px] text-white/80">
              Educação, Capacitação Técnica &amp; Investigação Científica
            </span>
          </div>

          <div class="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/[0.06] dark:divide-white/10">
            <!-- MUV Academy -->
            <div class="p-6">
              <RouterLink
                :to="`/grupo/${toSlug(educationItems[0]?.name || 'MUV Academy')}`"
                class="group flex items-start justify-between gap-4"
              >
                <div class="flex items-start gap-3.5">
                  <div class="w-11 h-11 rounded-xl bg-[#f3f0fa] dark:bg-[#5b4b8a]/25 text-[#5b4b8a] dark:text-[#a78bfa] flex items-center justify-center shrink-0">
                    <i class="pi pi-graduation-cap text-xl"></i>
                  </div>
                  <div>
                    <h4 class="text-base font-display font-semibold text-[#171a20] dark:text-white group-hover:text-[#3e6ae1] transition-colors inline-flex items-center gap-2">
                      {{ educationItems[0]?.name || 'MUV Academy' }}
                      <i class="pi pi-arrow-right text-xs opacity-60 group-hover:translate-x-0.5 transition-transform"></i>
                    </h4>
                    <p class="text-xs text-[#5c5e62] dark:text-zinc-400 mt-1 leading-relaxed">
                      {{ educationItems[0]?.description }}
                    </p>
                  </div>
                </div>
              </RouterLink>

              <!-- Toggleable 8 Specialized Schools -->
              <div class="mt-4 pt-4 border-t border-black/[0.06] dark:border-white/10">
                <button
                  type="button"
                  @click="showSchools = !showSchools"
                  class="inline-flex items-center gap-2 text-xs font-semibold text-[#3e6ae1] hover:underline"
                >
                  <i :class="showSchools ? 'pi pi-chevron-up' : 'pi pi-chevron-down'" class="text-[10px]"></i>
                  {{ showSchools ? 'Ocultar' : 'Ver' }} {{ specializedSchools.length }} Escolas Especializadas da MUV Academy
                </button>
                <div v-if="showSchools" class="grid sm:grid-cols-2 gap-2 mt-3">
                  <RouterLink
                    v-for="school in specializedSchools"
                    :key="school.name"
                    :to="`/grupo/${toSlug(school.name)}`"
                    class="px-3 py-2 rounded-lg bg-[#f8f9fb] dark:bg-[#191a1f] border border-black/[0.05] dark:border-white/10 hover:border-[#3e6ae1]/40 hover:text-[#3e6ae1] text-[11px] font-medium text-[#171a20] dark:text-zinc-200 transition-colors flex items-center justify-between gap-2"
                  >
                    <span class="truncate">{{ school.name }}</span>
                    <i class="pi pi-arrow-right text-[9px] opacity-60 shrink-0"></i>
                  </RouterLink>
                </div>
              </div>
            </div>

            <!-- MUV Research -->
            <RouterLink
              :to="`/grupo/${toSlug(educationItems[1]?.name || 'MUV Research')}`"
              class="group p-6 flex items-start gap-3.5 hover:bg-[#fafafa] dark:hover:bg-white/[0.02] transition-colors"
            >
              <div class="w-11 h-11 rounded-xl bg-[#f3f0fa] dark:bg-[#5b4b8a]/25 text-[#5b4b8a] dark:text-[#a78bfa] flex items-center justify-center shrink-0">
                <i class="pi pi-search text-lg"></i>
              </div>
              <div>
                <h4 class="text-base font-display font-semibold text-[#171a20] dark:text-white group-hover:text-[#3e6ae1] transition-colors inline-flex items-center gap-2">
                  {{ educationItems[1]?.name || 'MUV Research' }}
                  <i class="pi pi-arrow-right text-xs opacity-60 group-hover:translate-x-0.5 transition-transform"></i>
                </h4>
                <p class="text-xs text-[#5c5e62] dark:text-zinc-400 mt-1 leading-relaxed">
                  {{ educationItems[1]?.description }}
                </p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- 4. Produtos Comerciais & Iniciativas Associadas -->
      <div class="grid lg:grid-cols-3 gap-6 mt-8">
        <!-- Produtos e Pacotes Comerciais -->
        <div class="lg:col-span-2 bg-white dark:bg-[#141416] rounded-2xl p-6 border border-black/[0.06] dark:border-white/10">
          <div class="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-black/[0.06] dark:border-white/10">
            <div class="flex items-center gap-2.5">
              <i class="pi pi-box text-[#3e6ae1]"></i>
              <h3 class="text-base font-display font-semibold text-[#171a20] dark:text-white">
                Produtos e Pacotes Comerciais
              </h3>
            </div>
            <span class="text-[11px] font-semibold text-[#5c5e62] dark:text-zinc-400">
              {{ commercialProducts.length }} soluções
            </span>
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <RouterLink
              v-for="prod in commercialProducts"
              :key="prod.name"
              :to="`/grupo/${toSlug(prod.name)}`"
              class="group px-3.5 py-2.5 rounded-lg bg-[#f8f9fb] dark:bg-[#191a1f] border border-black/[0.05] dark:border-white/10 hover:border-[#3e6ae1]/40 transition-colors flex items-center justify-between gap-2"
            >
              <div class="min-w-0">
                <div class="text-xs font-semibold text-[#171a20] dark:text-white group-hover:text-[#3e6ae1] transition-colors truncate">{{ prod.name }}</div>
                <div class="text-[11px] text-[#5c5e62] dark:text-zinc-400 mt-0.5 truncate">{{ prod.description }}</div>
              </div>
              <i class="pi pi-arrow-right text-[10px] text-[#5c5e62] group-hover:text-[#3e6ae1] shrink-0 transition-colors"></i>
            </RouterLink>
          </div>
        </div>

        <!-- Outras Iniciativas Associadas -->
        <div class="bg-white dark:bg-[#141416] rounded-2xl p-6 border border-black/[0.06] dark:border-white/10 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2.5 pb-4 mb-4 border-b border-black/[0.06] dark:border-white/10">
              <i class="pi pi-building text-[#3e6ae1]"></i>
              <h3 class="text-base font-display font-semibold text-[#171a20] dark:text-white">
                Iniciativas Associadas
              </h3>
            </div>
            <div class="space-y-2.5">
              <RouterLink
                v-for="assoc in associatedInitiatives"
                :key="assoc.name"
                :to="`/grupo/${toSlug(assoc.name)}`"
                class="group px-4 py-3 rounded-lg bg-[#f8f9fb] dark:bg-[#191a1f] border border-black/[0.05] dark:border-white/10 hover:border-[#3e6ae1]/40 transition-colors flex items-center justify-between gap-2.5"
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-2 h-2 rounded-full bg-[#3e6ae1] shrink-0"></span>
                  <span class="text-xs sm:text-sm font-semibold text-[#171a20] dark:text-white group-hover:text-[#3e6ae1] transition-colors truncate">{{ assoc.name }}</span>
                </div>
                <i class="pi pi-arrow-right text-[10px] text-[#5c5e62] group-hover:text-[#3e6ae1] shrink-0 transition-colors"></i>
              </RouterLink>
            </div>
          </div>

          <p class="mt-6 text-[11px] text-[#5c5e62] dark:text-zinc-400 leading-relaxed pt-4 border-t border-black/[0.06] dark:border-white/10">
            Arquitectura comercial proposta: cinco divisões estratégicas e 22 unidades especializadas.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
