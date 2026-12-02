<script setup>
import { onMounted } from 'vue'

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

    <!-- Content -->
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
  </div>
</template>
