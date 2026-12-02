<script setup>
import { ref, computed, onMounted } from 'vue'
import { contentService } from '@/services/content.service'
import Dialog from 'primevue/dialog'

const categories = ref([
  { id: 'all', label: 'Todos' }
])

const activeCategory = ref('all')
const projects = ref([])
const impactStats = ref([])
const aboutMuv = ref(null)
const loading = ref(true)
const showProjectDetail = ref(false)
const selectedProject = ref(null)
const activeThumbIndex = ref(0)

const fetchData = async () => {
  try {
    loading.value = true
    const [projRes, statsRes, aboutRes, catRes] = await Promise.all([
      contentService.getProjects(),
      contentService.getSetting('impact_stats'),
      contentService.getSetting('about_us'),
      contentService.getSetting('project_categories')
    ])
    
    if (projRes.data.success) {
      projects.value = projRes.data.data.projects
    }

    if (statsRes.data.success && statsRes.data.data.setting) {
      impactStats.value = statsRes.data.data.setting.value
    }

    if (aboutRes.data.success && aboutRes.data.data.setting) {
      aboutMuv.value = aboutRes.data.data.setting
    }

    if (catRes.data.success && catRes.data.data.setting) {
      categories.value = [
        { id: 'all', label: 'Todos' },
        ...catRes.data.data.setting.value
      ]
    } else {
      categories.value = [
        { id: 'all', label: 'Todos' },
        { id: 'web', label: 'WEB / APPS' },
        { id: 'consultoria', label: 'CONSULTORIA' },
        { id: 'manutencao', label: 'Montagem e Manutenção' }
      ]
    }
  } catch (error) {
    console.error('Erro ao buscar dados do portfólio:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return projects.value
  return projects.value.filter(p => p.category === activeCategory.value)
})

const openProjectDetails = (project) => {
  selectedProject.value = project
  activeThumbIndex.value = 0
  showProjectDetail.value = true
}
</script>

<template>
  <div class="pb-20 animate-fade-in relative bg-white dark:bg-[#0a0a0c]">
    <!-- Hero Section -->
    <section class="py-16 sm:py-20 bg-[#f4f4f4] dark:bg-[#141416] border-b border-black/[0.06] dark:border-white/10 mb-14">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 text-center">
        <p class="text-xs font-semibold tracking-widest uppercase text-[#5c5e62] dark:text-zinc-400 mb-2">
          Seleção Especial
        </p>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-semibold mb-4 text-[#171a20] dark:text-white tracking-tight">
          Nosso Portfólio
        </h1>
        <p class="text-base md:text-lg text-[#5c5e62] dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Projetos de engenharia, energia solar, consultoria e transformação digital desenvolvidos para impulsionar empresas em Moçambique.
        </p>
      </div>
    </section>

    <!-- Quem Somos & Informação Histórica -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-16">
      <div class="grid lg:grid-cols-2 gap-6 items-stretch">
        <!-- Quem Somos -->
        <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-8 md:p-10 border border-black/[0.06] dark:border-white/10">
          <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-5 flex items-center gap-2.5">
            <i class="pi pi-users text-[#3e6ae1] text-lg"></i>
            Quem Somos
          </h2>
          <div class="space-y-3.5 text-[#393c41] dark:text-zinc-300 leading-relaxed text-sm sm:text-[15px]">
            <p>
              A <strong>MUV – EDUCAÇÃO &amp; ENGENHARIA</strong> é uma empresa moçambicana, fundada em 2005 e sediada na província de Maputo, 
              especializada no fornecimento de materiais elétricos, soluções para geração local e armazenamento de energia.
            </p>
            <p>
              Trazemos soluções tecnológicas que reduzem a forte dependência da rede elétrica nacional, melhoram a eficiência 
              e reduzem o custo da energia. Prestamos consultoria financeira e técnica, realizando estudos de viabilidade 
              de projetos de energias renováveis e centrais solares ligadas à rede.
            </p>
            <p class="font-medium text-[#171a20] dark:text-white">
              Nossa estratégia foca-se em uso produtivo, iluminação pública, sistemas domésticos e indústrias de pequeno e médio porte.
            </p>
          </div>
        </div>

        <!-- Informação Histórica -->
        <div class="bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-8 md:p-10 border border-black/[0.06] dark:border-white/10 flex flex-col justify-between">
          <div>
            <h2 class="text-2xl font-display font-semibold text-[#171a20] dark:text-white mb-5 flex items-center gap-2.5">
              <i class="pi pi-history text-[#3e6ae1] text-lg"></i>
              Informação Histórica
            </h2>
            <div class="space-y-3.5 text-[#393c41] dark:text-zinc-300 leading-relaxed text-sm sm:text-[15px]">
              <p>
                Fundada em 2005 com a missão de ser referência de excelência no setor energético moçambicano, a MUV opera há 
                <strong>16 anos</strong> no fornecimento de materiais e formação profissional.
              </p>
              <p>
                Atualmente em todas as províncias de Moçambique, expandimos para mercados internacionais com parcerias globais 
                em tecnologias de armazenamento de energia. Nosso modelo baseia-se em melhorar competências técnicas e 
                eficiência energética.
              </p>
            </div>
          </div>
          
          <div class="mt-6 flex items-center gap-4 py-3 px-5 bg-white dark:bg-[#0a0a0c] rounded-lg w-fit border border-black/[0.06] dark:border-white/10">
            <div class="text-2xl font-semibold text-[#3e6ae1]">+16</div>
            <div class="text-[11px] font-semibold uppercase tracking-wider leading-tight text-[#5c5e62] dark:text-zinc-400">Anos de<br/>Experiência</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Impact Stats Bar -->
    <section v-if="impactStats.length > 0" class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-14">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#f4f4f4] dark:bg-[#141416] rounded-xl p-8 border border-black/[0.06] dark:border-white/10">
        <div v-for="(stat, index) in impactStats" :key="index" class="flex flex-col items-center text-center p-3">
          <i :class="stat.icon" class="text-xl text-[#3e6ae1] mb-3"></i>
          <div class="text-3xl md:text-4xl font-display font-semibold text-[#171a20] dark:text-white mb-1">
            +{{ stat.value }}
          </div>
          <p class="text-xs font-medium uppercase tracking-wider text-[#5c5e62] dark:text-zinc-400">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- Filters Section -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-10">
      <div class="flex flex-wrap justify-center gap-2">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="activeCategory = cat.id"
          class="px-5 py-2 rounded-[4px] text-xs sm:text-sm font-medium transition-colors border"
          :class="[
            activeCategory === cat.id
              ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
              : 'bg-[#f4f4f4] dark:bg-[#141416] text-[#393c41] dark:text-zinc-300 border-black/[0.06] dark:border-white/10 hover:bg-black/[0.06] dark:hover:bg-white/10'
          ]"
        >
          {{ cat.label }}
        </button>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative min-h-[360px]">
      <transition-group 
        name="project-list" 
        tag="div" 
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div 
          v-for="project in filteredProjects" 
          :key="project._id"
          @click="openProjectDetails(project)"
          class="group bg-[#f4f4f4] dark:bg-[#141416] border border-black/[0.06] dark:border-white/10 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
        >
          <!-- Image Container -->
          <div class="relative h-60 overflow-hidden bg-zinc-900">
            <img 
              :src="project.images?.[0] || project.image || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600'" 
              :alt="project.title"
              class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>

            <div class="absolute top-3.5 right-3.5">
              <a 
                v-if="project.link && project.link !== '#'"
                :href="project.link" 
                target="_blank" 
                rel="noopener noreferrer"
                class="w-8 h-8 rounded-[4px] bg-white/90 text-[#171a20] flex items-center justify-center hover:bg-white transition-colors" 
                @click.stop
              >
                <i class="pi pi-arrow-up-right text-xs"></i>
              </a>
            </div>

            <div class="absolute bottom-3.5 left-4 right-4 flex flex-wrap gap-1.5">
              <span 
                v-for="(tag, index) in project.tags" 
                :key="index"
                class="px-2 py-0.5 bg-black/55 backdrop-blur-sm text-white text-[10px] font-medium rounded-[4px]"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Content -->
          <div class="p-6 flex flex-col flex-grow">
            <div class="mb-2.5">
              <span class="text-[10px] font-semibold tracking-wider uppercase text-[#3e6ae1]">
                {{ categories.find(c => c.id === project.category)?.label }}
              </span>
            </div>

            <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-2">
              {{ project.title }}
            </h3>
            
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
              {{ project.description }}
            </p>

            <div class="pt-4 border-t border-black/[0.06] dark:border-white/10 flex items-center justify-between text-xs font-medium text-[#171a20] dark:text-white">
              <span>Ver Case Study</span>
              <i class="pi pi-arrow-right text-[11px] group-hover:translate-x-1 transition-transform text-[#3e6ae1]"></i>
            </div>
          </div>
        </div>
      </transition-group>
      
      <!-- Empty State -->
      <transition name="fade">
        <div v-if="filteredProjects.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
          <i class="pi pi-filter-slash text-4xl text-[#5c5e62] mb-4"></i>
          <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-1">Sem resultados</h3>
          <p class="text-sm text-[#5c5e62] dark:text-zinc-400 max-w-sm">Nenhum projeto encontrado para esta categoria no momento.</p>
        </div>
      </transition>
    </section>

    <!-- Call to Action Banner -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-20">
      <div class="rounded-xl p-10 md:p-16 text-center text-white bg-[#171a20]">
        <div class="max-w-2xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-semibold text-white mb-4">Inspiração que gera Resultados</h2>
          <p class="text-white/75 text-sm sm:text-base mb-8 leading-relaxed">
            O próximo case de sucesso pode ser a sua empresa. Fale com nossos especialistas e construa soluções sólidas para os seus clientes.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <router-link to="/services" class="btn btn-primary w-full sm:w-auto px-8">
              Iniciar Projeto
            </router-link>
            <router-link to="/about" class="px-8 py-2.5 rounded-[4px] bg-white hover:bg-[#f4f4f4] text-[#171a20] text-sm font-medium w-full sm:w-auto transition-colors">
              Conheça a Equipa
            </router-link>
          </div>
        </div>
      </div>
    </section>
    <!-- Project Detail Dialog -->
    <Dialog 
      v-model:visible="showProjectDetail" 
      modal 
      dismissableMask
      class="p-0 overflow-hidden bg-surface-dark border-none w-full max-w-5xl mx-4"
      contentClass="p-0 overflow-hidden"
      :showHeader="false"
    >
      <div v-if="selectedProject" class="flex flex-col lg:flex-row h-auto lg:h-[80vh]">
        <!-- Gallery Side -->
        <div class="w-full lg:w-3/5 bg-black flex flex-col relative h-[40vh] lg:h-full">
           <button @click="showProjectDetail = false" class="absolute top-4 left-4 z-50 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors lg:hidden">
              <i class="pi pi-times"></i>
           </button>

           <!-- Main Image -->
           <div class="flex-1 w-full h-full relative overflow-hidden">
             <transition name="fade" mode="out-in">
               <img 
                 :key="activeThumbIndex"
                 :src="selectedProject.images?.[activeThumbIndex] || selectedProject.images?.[0] || selectedProject.image" 
                 class="w-full h-full object-contain"
               />
             </transition>
           </div>

           <!-- Thumbnails -->
           <div v-if="selectedProject.images?.length > 1" class="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-4 z-20">
             <div 
               v-for="(img, idx) in selectedProject.images" 
               :key="idx"
               @click="activeThumbIndex = idx"
               class="w-16 h-12 rounded-lg overflow-hidden cursor-pointer border-2 transition-all shadow-xl"
               :class="activeThumbIndex === idx ? 'border-primary-500 scale-110 shadow-primary-500/20' : 'border-white/20 opacity-60 hover:opacity-100'"
             >
               <img :src="img" class="w-full h-full object-cover" />
             </div>
           </div>
        </div>

        <!-- Info Side -->
        <div class="w-full lg:w-2/5 p-8 md:p-12 bg-surface-dark flex flex-col overflow-y-auto">
          <div class="flex justify-between items-start mb-8">
            <span class="text-xs font-bold tracking-widest uppercase text-primary-500 bg-primary-500/10 px-3 py-1 rounded-full">
              {{ categories.find(c => c.id === selectedProject.category)?.label }}
            </span>
            <button @click="showProjectDetail = false" class="hidden lg:flex w-8 h-8 rounded-full hover:bg-white/5 items-center justify-center text-slate-400 hover:text-white transition-colors">
              <i class="pi pi-times"></i>
            </button>
          </div>

          <h2 class="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight">
            {{ selectedProject.title }}
          </h2>

          <div class="flex flex-wrap gap-2 mb-8">
            <span v-for="tag in selectedProject.tags" :key="tag" class="px-3 py-1 bg-white/5 text-slate-400 text-xs font-semibold rounded-lg border border-white/5">
              {{ tag }}
            </span>
          </div>

          <div class="space-y-6 text-slate-400 leading-relaxed text-lg mb-12">
            <p v-for="(p, i) in selectedProject.description.split('\n')" :key="i">
              {{ p }}
            </p>
          </div>

          <div class="mt-auto pt-8 border-t border-white/5 flex gap-4">
            <a 
              v-if="selectedProject.link && selectedProject.link !== '#'"
              :href="selectedProject.link" 
              target="_blank" 
              class="flex-1 btn btn-primary !py-4 rounded-xl flex items-center justify-center gap-2 font-bold shadow-xl shadow-primary-500/20"
            >
              <i class="pi pi-external-link"></i>
              Visitar Projeto
            </a>
            <button 
              @click="showProjectDetail = false"
              class="flex-1 lg:hidden btn bg-white/5 hover:bg-white/10 !py-4 rounded-xl text-white font-bold transition-all"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  </div>
</template>

<style scoped>
/* List transitions */
.project-list-move, /* apply transition to moving elements */
.project-list-enter-active,
.project-list-leave-active {
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-list-enter-from,
.project-list-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(40px);
}

.project-list-leave-active {
  position: absolute; /* Ensures smooth list rearrangement */
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
