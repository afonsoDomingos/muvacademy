<script setup>
import { ref, computed, onMounted } from 'vue'
import { TEAM_DEPARTMENTS, PARTNERS_GROUPS, MUV_GROUP_META, MUV_GROUP_PILLARS } from '@/data/aboutData'

const activeDepartment = ref('all')
const activePillar = ref('all')

const filteredPillars = computed(() => {
  if (activePillar.value === 'all') return MUV_GROUP_PILLARS
  return MUV_GROUP_PILLARS.filter((pillar) => pillar.id === activePillar.value)
})

const filteredDepartments = computed(() => {
  if (activeDepartment.value === 'all') return TEAM_DEPARTMENTS
  return TEAM_DEPARTMENTS.filter((dept) => dept.id === activeDepartment.value)
})

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'MUV'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-[#0a0a0c]">
    <!-- Architectural Hero -->
    <section class="relative py-20 bg-[#171a20] text-white overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600"
        alt="MUV Educação e Engenharia"
        class="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent"></div>
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div class="max-w-3xl">
          <p class="text-xs font-semibold tracking-widest uppercase text-white/70 mb-2">A Nossa Identidade</p>
          <h1 class="text-4xl sm:text-6xl font-display font-semibold text-white tracking-tight leading-tight mb-5">
            MUV Educação e Engenharia
          </h1>
          <p class="text-white/80 text-base sm:text-lg leading-relaxed">
            A MUV é uma empresa moçambicana especializada em Educação, Engenharia e Transformação Digital, comprometida em impulsionar o desenvolvimento sustentável de pessoas e organizações.
          </p>
        </div>
      </div>
    </section>

    <!-- Institutional Identity -->
    <section class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          <div>
            <h2 class="text-2xl sm:text-3xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight mb-4">
              Formação de excelência e soluções tecnológicas práticas
            </h2>
            <p class="text-[#393c41] dark:text-zinc-300 text-base leading-relaxed">
              Acreditamos que educação e tecnologia são os motores do progresso — por isso, unimos capacitação técnica e consultoria em engenharia para preparar profissionais e empresas para os desafios do futuro.
            </p>
          </div>
          <div class="relative rounded-xl overflow-hidden aspect-video border border-black/[0.06] dark:border-white/10 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600"
              alt="Engenharia de Excelência"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent"></div>
            <div class="absolute bottom-5 left-5 flex items-center gap-2">
              <span class="text-[11px] font-semibold uppercase tracking-widest text-white">Engenharia de Excelência</span>
            </div>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
          <div class="bg-[#f4f4f4] dark:bg-[#141416] p-8 rounded-xl border border-black/[0.06] dark:border-white/10">
            <div class="w-10 h-10 rounded-[4px] bg-white dark:bg-white/10 flex items-center justify-center text-[#3e6ae1] mb-5">
              <i class="pi pi-compass text-lg"></i>
            </div>
            <h3 class="text-[#171a20] dark:text-white font-semibold text-xl mb-3">Missão</h3>
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm leading-relaxed">
              Contribuir para o avanço da educação e da engenharia, oferecendo formações de excelência e soluções consultivas inovadoras, atuando como um hub integrador de marcas, pessoas e conhecimentos que impulsionam o desenvolvimento sustentável.
            </p>
          </div>

          <div class="bg-[#f4f4f4] dark:bg-[#141416] p-8 rounded-xl border border-black/[0.06] dark:border-white/10">
            <div class="w-10 h-10 rounded-[4px] bg-white dark:bg-white/10 flex items-center justify-center text-[#3e6ae1] mb-5">
              <i class="pi pi-eye text-lg"></i>
            </div>
            <h3 class="text-[#171a20] dark:text-white font-semibold text-xl mb-3">Visão</h3>
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm leading-relaxed">
              Ser reconhecida como uma referência global em educação técnico-profissional e consultoria em engenharia, impulsionando a inovação, a formação de profissionais qualificados e o sucesso de projetos estratégicos em Moçambique e além-fronteiras.
            </p>
          </div>

          <div class="bg-[#f4f4f4] dark:bg-[#141416] p-8 rounded-xl sm:col-span-2 border border-black/[0.06] dark:border-white/10">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 class="text-[#171a20] dark:text-white font-semibold text-xl mb-1">Os Nossos Valores</h3>
                <p class="text-[#5c5e62] dark:text-zinc-400 text-sm">Os pilares que sustentam a nossa excelência.</p>
              </div>
              <div class="flex flex-wrap gap-2.5">
                <span
                  v-for="val in ['Excelência Educacional', 'Inovação', 'Colaboração', 'Integridade', 'Sustentabilidade']"
                  :key="val"
                  class="px-4 py-1.5 rounded-[4px] bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 text-xs font-medium text-[#171a20] dark:text-zinc-200"
                >
                  {{ val }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- MUV GROUP – Mapeamento das Iniciativas Empresariais -->
    <section
      id="muv-group"
      class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c] border-t border-black/[0.06] dark:border-white/10"
    >
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold tracking-widest uppercase text-[#3e6ae1] mb-2">
              {{ MUV_GROUP_META.subtitle }}
            </p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight mb-3">
              {{ MUV_GROUP_META.title }}
            </h2>
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              {{ MUV_GROUP_META.tagline }}
            </p>
          </div>

          <!-- Pillar Filter Pills -->
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              @click="activePillar = 'all'"
              class="px-3.5 py-2 rounded-[4px] text-xs font-medium transition-colors border"
              :class="[
                activePillar === 'all'
                  ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
                  : 'bg-[#f4f4f4] dark:bg-[#141416] text-[#393c41] dark:text-zinc-300 border-black/[0.08] dark:border-white/10 hover:bg-black/[0.04] dark:hover:bg-white/10'
              ]"
            >
              Todas as Áreas
            </button>
            <button
              v-for="pillar in MUV_GROUP_PILLARS"
              :key="pillar.id"
              type="button"
              @click="activePillar = pillar.id"
              class="px-3.5 py-2 rounded-[4px] text-xs font-medium transition-colors border"
              :class="[
                activePillar === pillar.id
                  ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
                  : 'bg-[#f4f4f4] dark:bg-[#141416] text-[#393c41] dark:text-zinc-300 border-black/[0.08] dark:border-white/10 hover:bg-black/[0.04] dark:hover:bg-white/10'
              ]"
            >
              {{ pillar.number }}. {{ pillar.title }}
            </button>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="pillar in filteredPillars"
            :key="pillar.id"
            class="bg-[#f4f4f4] dark:bg-[#141416] rounded-2xl p-6 sm:p-8 border border-black/[0.06] dark:border-white/10 flex flex-col"
          >
            <div class="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-black/[0.06] dark:border-white/10">
              <div class="flex items-start gap-4">
                <div class="w-11 h-11 rounded-lg bg-white dark:bg-[#191a1f] border border-black/[0.06] dark:border-white/10 text-[#3e6ae1] flex items-center justify-center shrink-0">
                  <i :class="pillar.icon" class="text-lg"></i>
                </div>
                <div>
                  <span class="text-[11px] font-semibold uppercase tracking-widest text-[#3e6ae1]">
                    {{ pillar.number }}
                  </span>
                  <h3 class="text-lg sm:text-xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
                    {{ pillar.title }}
                  </h3>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-white dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-[11px] font-semibold text-[#5c5e62] dark:text-zinc-300 shrink-0">
                {{ pillar.items.length }}
              </span>
            </div>

            <div class="space-y-3 flex-grow">
              <div
                v-for="item in pillar.items"
                :key="item.name"
                class="bg-white dark:bg-[#191a1f] rounded-xl p-4 border border-black/[0.06] dark:border-white/10 hover:border-[#3e6ae1]/35 transition-colors"
              >
                <h4 class="text-sm font-semibold text-[#171a20] dark:text-white">
                  {{ item.name }}
                </h4>
                <p
                  v-if="item.description"
                  class="text-xs text-[#5c5e62] dark:text-zinc-400 mt-1 leading-relaxed"
                >
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p class="mt-8 text-xs text-[#5c5e62] dark:text-zinc-400 leading-relaxed bg-[#f4f4f4] dark:bg-[#141416] p-4 rounded-xl border border-black/[0.06] dark:border-white/10">
          {{ MUV_GROUP_META.note }}
        </p>
      </div>
    </section>

    <!-- Equipa & Estrutura Organizacional -->
    <section
      id="equipa"
      class="py-16 lg:py-24 bg-[#f4f4f4] dark:bg-[#0e0e11] border-t border-black/[0.06] dark:border-white/10"
    >
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <!-- Section Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold tracking-widest uppercase text-[#3e6ae1] mb-2">
              Estrutura Organizacional
            </p>
            <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight mb-3">
              A Nossa Equipa
            </h2>
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              Profissionais dedicados e especialistas multidisciplinares organizados por departamentos para garantir rigor técnico, inovação e excelência em cada projecto e formação.
            </p>
          </div>

          <!-- Department Filter Pills -->
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              @click="activeDepartment = 'all'"
              class="px-3.5 py-2 rounded-[4px] text-xs font-medium transition-colors border"
              :class="[
                activeDepartment === 'all'
                  ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
                  : 'bg-white dark:bg-[#141416] text-[#393c41] dark:text-zinc-300 border-black/[0.08] dark:border-white/10 hover:bg-black/[0.04] dark:hover:bg-white/10'
              ]"
            >
              Todos os Departamentos
            </button>
            <button
              v-for="dept in TEAM_DEPARTMENTS"
              :key="dept.id"
              type="button"
              @click="activeDepartment = dept.id"
              class="px-3.5 py-2 rounded-[4px] text-xs font-medium transition-colors border"
              :class="[
                activeDepartment === dept.id
                  ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
                  : 'bg-white dark:bg-[#141416] text-[#393c41] dark:text-zinc-300 border-black/[0.08] dark:border-white/10 hover:bg-black/[0.04] dark:hover:bg-white/10'
              ]"
            >
              {{ dept.title }}
            </button>
          </div>
        </div>

        <!-- Departments List -->
        <div class="space-y-14">
          <div
            v-for="dept in filteredDepartments"
            :key="dept.id"
            class="bg-white dark:bg-[#141416] rounded-2xl p-6 sm:p-8 lg:p-10 border border-black/[0.06] dark:border-white/10 shadow-sm"
          >
            <!-- Department Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-black/[0.06] dark:border-white/10">
              <div class="flex items-start sm:items-center gap-4">
                <div class="w-11 h-11 rounded-lg bg-[#eef3fd] dark:bg-[#3e6ae1]/15 text-[#3e6ae1] flex items-center justify-center shrink-0">
                  <i :class="dept.icon" class="text-lg"></i>
                </div>
                <div>
                  <h3 class="text-lg sm:text-xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
                    {{ dept.title }}
                  </h3>
                  <p class="text-xs sm:text-sm text-[#5c5e62] dark:text-zinc-400 mt-0.5">
                    {{ dept.subtitle }}
                  </p>
                </div>
              </div>
              <span class="self-start sm:self-auto px-3 py-1 rounded-full bg-[#f4f4f4] dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-[11px] font-semibold text-[#5c5e62] dark:text-zinc-300">
                {{ dept.members.length }} {{ dept.members.length === 1 ? 'Profissional' : 'Profissionais' }}
              </span>
            </div>

            <!-- Team Cards Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <article
                v-for="member in dept.members"
                :key="`${dept.id}-${member.name}`"
                class="group bg-[#f8f9fa] dark:bg-[#191a1f] rounded-xl overflow-hidden border border-black/[0.06] dark:border-white/10 hover:border-[#3e6ae1]/35 dark:hover:border-[#3e6ae1]/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <!-- Uniform Photo Space / Placeholder -->
                <div class="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#eaedf2] via-[#f4f5f7] to-[#e2e7ef] dark:from-[#1f2128] dark:via-[#18191e] dark:to-[#121317] border-b border-black/[0.06] dark:border-white/10">
                  <img
                    v-if="member.photo"
                    :src="member.photo"
                    :alt="member.name"
                    class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                  <div
                    v-else
                    class="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none"
                  >
                    <div class="w-20 h-20 rounded-full bg-white dark:bg-[#23252d] border border-black/[0.08] dark:border-white/10 shadow-sm flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
                      <span class="text-xl font-display font-semibold tracking-wider text-[#171a20] dark:text-white">
                        {{ getInitials(member.name) }}
                      </span>
                    </div>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-white/80 dark:bg-white/5 border border-black/[0.06] dark:border-white/10 text-[10px] font-medium uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400">
                      <i class="pi pi-camera text-[10px]"></i>
                      Fotografia em breve
                    </span>
                  </div>
                </div>

                <!-- Member Info -->
                <div class="p-6 flex flex-col flex-grow">
                  <p class="text-[11px] font-semibold uppercase tracking-widest text-[#3e6ae1] mb-1.5">
                    {{ member.role }}
                  </p>
                  <h4 class="text-lg font-display font-semibold text-[#171a20] dark:text-white tracking-tight">
                    {{ member.name }}
                  </h4>

                  <div
                    v-if="member.specialization"
                    class="mt-4 pt-4 border-t border-black/[0.06] dark:border-white/10"
                  >
                    <p class="text-[10px] font-semibold uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400 mb-1">
                      Área de Especialização
                    </p>
                    <p class="text-sm text-[#393c41] dark:text-zinc-300 leading-relaxed">
                      {{ member.specialization }}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Parceiros Nacionais e Internacionais -->
    <section
      id="parceiros"
      class="py-16 lg:py-24 bg-white dark:bg-[#0a0a0c] border-t border-black/[0.06] dark:border-white/10"
    >
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div class="max-w-2xl mb-12">
          <p class="text-xs font-semibold tracking-widest uppercase text-[#3e6ae1] mb-2">
            Cooperação &amp; Alianças
          </p>
          <h2 class="text-3xl sm:text-4xl font-display font-semibold text-[#171a20] dark:text-white tracking-tight mb-3">
            Nossos Parceiros
          </h2>
          <p class="text-[#5c5e62] dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            Instituições académicas e parceiros estratégicos nacionais e internacionais que colaboram com a MUV na promoção do conhecimento, inovação e engenharia.
          </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-8">
          <div
            v-for="group in PARTNERS_GROUPS"
            :key="group.id"
            class="bg-[#f4f4f4] dark:bg-[#141416] rounded-2xl p-6 sm:p-8 border border-black/[0.06] dark:border-white/10 flex flex-col"
          >
            <div class="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-black/[0.06] dark:border-white/10">
              <div>
                <h3 class="text-xl font-display font-semibold text-[#171a20] dark:text-white">
                  {{ group.title }}
                </h3>
                <p class="text-xs sm:text-sm text-[#5c5e62] dark:text-zinc-400 mt-1">
                  {{ group.subtitle }}
                </p>
              </div>
              <span class="px-3 py-1 rounded-[4px] bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 text-[11px] font-semibold uppercase tracking-wider text-[#3e6ae1] shrink-0">
                {{ group.badge }}
              </span>
            </div>

            <div class="grid sm:grid-cols-2 gap-4">
              <div
                v-for="partner in group.partners"
                :key="partner.name"
                class="group bg-white dark:bg-[#191a1f] rounded-xl p-5 border border-black/[0.06] dark:border-white/10 hover:border-[#3e6ae1]/35 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <!-- Uniform Partner Logo Placeholder / Image -->
                <div class="h-20 w-full rounded-lg bg-[#f8f9fa] dark:bg-[#121317] border border-dashed border-black/[0.1] dark:border-white/10 flex items-center justify-center mb-4 overflow-hidden px-4">
                  <img
                    v-if="partner.logo"
                    :src="partner.logo"
                    :alt="partner.name"
                    class="max-h-14 w-auto object-contain"
                  />
                  <div v-else class="flex items-center gap-2 text-[#171a20] dark:text-white">
                    <i class="pi pi-building text-[#3e6ae1] text-base"></i>
                    <span class="font-display font-bold tracking-wide text-base">
                      {{ partner.name }}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 class="text-base font-display font-semibold text-[#171a20] dark:text-white">
                    {{ partner.name }}
                  </h4>
                  <div class="flex items-center justify-between gap-2 mt-1.5">
                    <span class="text-xs text-[#5c5e62] dark:text-zinc-400">
                      {{ partner.type }}
                    </span>
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#eef3fd] dark:bg-[#3e6ae1]/15 text-[#3e6ae1] text-[11px] font-medium">
                      <i class="pi pi-map-marker text-[10px]"></i>
                      {{ partner.country }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
