<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'primevue/usetoast'
import api from '@/services/api'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import { TEAM_DEPARTMENTS, PARTNERS_GROUPS, MUV_GROUP_PILLARS } from '@/data/aboutData'
import { WORK_PORTFOLIO_SECTIONS, PUBLIC_WORK_DOCUMENTS } from '@/data/portfolioWorkData'
import { toSlug, getAllMuvUnits } from '@/data/muvUnitsData'
import { useSiteContent } from '@/composables/useSiteContent'

const toast = useToast()
const { loadSiteContent } = useSiteContent()

const activeTab = ref('team')
const saving = ref(false)
const uploadingKey = ref('')

const teamData = ref(structuredClone(TEAM_DEPARTMENTS))
const partnersData = ref(structuredClone(PARTNERS_GROUPS))
const pillarsData = ref(structuredClone(MUV_GROUP_PILLARS))
const unitOverrides = ref({})
const workSectionsData = ref(structuredClone(WORK_PORTFOLIO_SECTIONS))
const docsData = ref(structuredClone(PUBLIC_WORK_DOCUMENTS))

const selectedUnitSlug = ref('')
const unitForm = ref({
  name: '',
  description: '',
  banner: '',
  highlightsText: '',
  ctaLink: '/services',
  ctaLabel: 'Solicitar Proposta / Serviço'
})

const tabs = [
  { id: 'team', label: 'Equipa & Departamentos', icon: 'pi pi-users' },
  { id: 'partners', label: 'Parceiros (Sobre Nós)', icon: 'pi pi-building' },
  { id: 'muvgroup', label: 'MUV GROUP & Páginas', icon: 'pi pi-sitemap' },
  { id: 'works', label: 'Trabalhos & PDFs Públicos', icon: 'pi pi-briefcase' }
]

const loadAllSettings = async () => {
  try {
    const [teamRes, partnersRes, pillarsRes, overridesRes, workRes, docsRes] = await Promise.all([
      api.get('/content/settings/team_departments').catch(() => null),
      api.get('/content/settings/institutional_partners').catch(() => null),
      api.get('/content/settings/muv_group_pillars').catch(() => null),
      api.get('/content/settings/muv_units_overrides').catch(() => null),
      api.get('/content/settings/work_portfolio_sections').catch(() => null),
      api.get('/content/settings/public_work_documents').catch(() => null)
    ])

    const val = (res) => res?.data?.data?.setting?.value
    if (Array.isArray(val(teamRes)) && val(teamRes).length > 0) teamData.value = val(teamRes)
    if (Array.isArray(val(partnersRes)) && val(partnersRes).length > 0) partnersData.value = val(partnersRes)
    if (Array.isArray(val(pillarsRes)) && val(pillarsRes).length > 0) pillarsData.value = val(pillarsRes)
    if (val(overridesRes) && typeof val(overridesRes) === 'object') unitOverrides.value = val(overridesRes)
    if (Array.isArray(val(workRes)) && val(workRes).length > 0) workSectionsData.value = val(workRes)
    if (Array.isArray(val(docsRes)) && val(docsRes).length > 0) docsData.value = val(docsRes)
  } catch (e) {
    console.error('Erro ao carregar dados CMS:', e)
  }
}

onMounted(loadAllSettings)

const uploadImage = async (event, key, onUrl) => {
  const file = event?.target?.files?.[0]
  if (!file) return
  const formData = new FormData()
  formData.append('image', file)
  uploadingKey.value = key
  try {
    const res = await api.post('/upload/course-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    const url = res?.data?.data?.url
    if (url) {
      onUrl(url)
      toast.add({ severity: 'success', summary: 'Imagem carregada', detail: 'Upload concluído com sucesso.', life: 2500 })
    }
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro de Upload', detail: 'Não foi possível carregar a imagem.', life: 3000 })
  } finally {
    uploadingKey.value = ''
  }
}

const saveSetting = async (key, value, label) => {
  saving.value = true
  try {
    await api.put(`/content/settings/${key}`, { value })
    await loadSiteContent(true)
    toast.add({ severity: 'success', summary: 'Guardado', detail: `${label} actualizado com sucesso.`, life: 3000 })
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro ao guardar', detail: err.response?.data?.message || 'Falha ao guardar alterações.', life: 3500 })
  } finally {
    saving.value = false
  }
}

// --- TEAM CRUD ---
const addDepartment = () => {
  teamData.value.push({
    id: `dept-${Date.now()}`,
    title: 'NOVO DEPARTAMENTO',
    subtitle: 'Descrição do departamento.',
    icon: 'pi pi-users',
    members: []
  })
}
const removeDepartment = (idx) => {
  teamData.value.splice(idx, 1)
}
const addMember = (deptIdx) => {
  teamData.value[deptIdx].members.push({
    name: '',
    role: '',
    specialization: '',
    photo: null
  })
}
const removeMember = (deptIdx, mIdx) => {
  teamData.value[deptIdx].members.splice(mIdx, 1)
}
const saveTeam = () => saveSetting('team_departments', teamData.value, 'Equipa e Departamentos')

// --- PARTNERS CRUD ---
const addPartner = (gIdx) => {
  partnersData.value[gIdx].partners.push({
    name: '',
    country: gIdx === 0 ? 'Moçambique' : 'Internacional',
    type: gIdx === 0 ? 'Parceiro Nacional' : 'Parceiro Internacional',
    logo: null
  })
}
const removePartner = (gIdx, pIdx) => {
  partnersData.value[gIdx].partners.splice(pIdx, 1)
}
const savePartners = () => saveSetting('institutional_partners', partnersData.value, 'Parceiros Institucionais')

// --- MUV GROUP CRUD ---
const addPillarUnit = (pIdx) => {
  pillarsData.value[pIdx].items.push({
    name: 'Nova Unidade MUV',
    description: 'Descrição da unidade.'
  })
}
const removePillarUnit = (pIdx, uIdx) => {
  pillarsData.value[pIdx].items.splice(uIdx, 1)
}
const selectUnitForEdit = (itemName) => {
  const slug = toSlug(itemName)
  selectedUnitSlug.value = slug
  const resolved = getAllMuvUnits(pillarsData.value, unitOverrides.value, workSectionsData.value, docsData.value).find(
    (u) => u.slug === slug
  )
  const existing = unitOverrides.value[slug] || {}
  unitForm.value = {
    name: existing.name || resolved?.name || itemName,
    description: existing.description || resolved?.description || '',
    banner: existing.banner || resolved?.banner || '',
    highlightsText: (existing.highlights || resolved?.highlights || []).join('\n'),
    ctaLink: existing.ctaLink || resolved?.ctaLink || '/services',
    ctaLabel: existing.ctaLabel || resolved?.ctaLabel || 'Solicitar Proposta / Serviço'
  }
}
const applyUnitOverride = () => {
  if (!selectedUnitSlug.value) return
  unitOverrides.value[selectedUnitSlug.value] = {
    name: unitForm.value.name,
    description: unitForm.value.description,
    banner: unitForm.value.banner,
    highlights: unitForm.value.highlightsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean),
    ctaLink: unitForm.value.ctaLink,
    ctaLabel: unitForm.value.ctaLabel
  }
  toast.add({ severity: 'info', summary: 'Actualizado', detail: 'Clique em "Guardar MUV GROUP" para publicar.', life: 2500 })
}
const saveMuvGroup = async () => {
  saving.value = true
  try {
    await Promise.all([
      api.put('/content/settings/muv_group_pillars', { value: pillarsData.value }),
      api.put('/content/settings/muv_units_overrides', { value: unitOverrides.value })
    ])
    await loadSiteContent(true)
    toast.add({ severity: 'success', summary: 'Guardado', detail: 'MUV GROUP e páginas de unidades guardados.', life: 3000 })
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar MUV GROUP.', life: 3000 })
  } finally {
    saving.value = false
  }
}

// --- WORK PORTFOLIO & PDFS CRUD ---
const addWorkItem = (sIdx) => {
  workSectionsData.value[sIdx].items.push({
    title: '',
    client: '',
    year: new Date().getFullYear().toString(),
    category: workSectionsData.value[sIdx].title,
    description: '',
    image: ''
  })
}
const removeWorkItem = (sIdx, iIdx) => {
  workSectionsData.value[sIdx].items.splice(iIdx, 1)
}
const addDocument = () => {
  docsData.value.push({
    id: `doc-${Date.now()}`,
    title: '',
    category: 'Cartas Abonatórias',
    description: '',
    url: ''
  })
}
const removeDocument = (dIdx) => {
  docsData.value.splice(dIdx, 1)
}
const saveWorksAndDocs = async () => {
  saving.value = true
  try {
    await Promise.all([
      api.put('/content/settings/work_portfolio_sections', { value: workSectionsData.value }),
      api.put('/content/settings/public_work_documents', { value: docsData.value })
    ])
    await loadSiteContent(true)
    toast.add({ severity: 'success', summary: 'Guardado', detail: 'Portefólio de Trabalhos e PDFs actualizados.', life: 3000 })
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar trabalhos e PDFs.', life: 3000 })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="mt-16 mb-16">
    <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
      <div>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-sliders-h text-blue-500"></i>
          Gestão Completa de Conteúdo (Equipa, Parceiros, MUV GROUP &amp; Trabalhos)
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Edite textos, carregue fotografias/banners, crie ou remova registos directamente a partir do painel administrativo.
        </p>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        @click="activeTab = tab.id"
        class="px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border transition-all"
        :class="
          activeTab === tab.id
            ? 'bg-[#3e6ae1] text-white border-transparent shadow-sm'
            : 'bg-white dark:bg-[#141416] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'
        "
      >
        <i :class="tab.icon" class="text-xs"></i>
        {{ tab.label }}
      </button>
    </div>

    <!-- TAB 1: EQUIPA & DEPARTAMENTOS -->
    <div v-if="activeTab === 'team'" class="glass-card p-6 border-l-4 border-blue-500 space-y-6">
      <div class="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <h3 class="text-lg font-bold text-slate-900 dark:text-white">Equipa &amp; Departamentos (Sobre Nós)</h3>
        <div class="flex gap-2">
          <button type="button" @click="addDepartment" class="btn btn-secondary !py-2 !px-4 text-xs">
            <i class="pi pi-plus"></i> Novo Departamento
          </button>
          <button type="button" @click="saveTeam" :disabled="saving" class="btn btn-primary !py-2 !px-5 text-xs">
            <i class="pi pi-save"></i> {{ saving ? 'A guardar...' : 'Guardar Equipa' }}
          </button>
        </div>
      </div>

      <div v-for="(dept, dIdx) in teamData" :key="dept.id || dIdx" class="bg-slate-50 dark:bg-black/20 p-5 rounded-xl border border-slate-200 dark:border-white/10 space-y-4">
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-end justify-between">
          <div class="grid sm:grid-cols-3 gap-3 flex-1 w-full">
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Departamento</label>
              <InputText v-model="dept.title" class="input w-full !text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Subtítulo</label>
              <InputText v-model="dept.subtitle" class="input w-full !text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">Ícone (PrimeIcons)</label>
              <InputText v-model="dept.icon" class="input w-full !text-sm" placeholder="pi pi-users" />
            </div>
          </div>
          <div class="flex gap-2 shrink-0">
            <button type="button" @click="addMember(dIdx)" class="btn btn-secondary !py-2 !px-3 text-xs">
              <i class="pi pi-user-plus"></i> Adicionar Membro
            </button>
            <button type="button" @click="removeDepartment(dIdx)" class="btn bg-red-100 text-red-600 hover:bg-red-500 hover:text-white !p-2 text-xs" title="Remover departamento">
              <i class="pi pi-trash"></i>
            </button>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-3">
          <div v-for="(member, mIdx) in dept.members" :key="mIdx" class="bg-white dark:bg-[#141416] p-4 rounded-lg border border-slate-200 dark:border-white/10 flex gap-3 items-start">
            <div class="w-20 shrink-0 space-y-1.5">
              <div class="w-20 h-20 rounded-lg overflow-hidden bg-slate-200 dark:bg-white/5 flex items-center justify-center">
                <img v-if="member.photo" :src="member.photo" :alt="member.name" class="w-full h-full object-cover" />
                <i v-else class="pi pi-user text-xl text-slate-400"></i>
              </div>
              <label class="btn btn-secondary !py-1 !px-2 text-[10px] w-full cursor-pointer flex items-center justify-center gap-1">
                <i class="pi pi-upload text-[10px]"></i> Foto
                <input type="file" class="hidden" accept="image/*" @change="uploadImage($event, `team-${dIdx}-${mIdx}`, (url) => member.photo = url)" />
              </label>
            </div>
            <div class="flex-1 space-y-2">
              <InputText v-model="member.name" class="input w-full !text-xs" placeholder="Nome completo" />
              <InputText v-model="member.role" class="input w-full !text-xs" placeholder="Cargo / Função" />
              <InputText v-model="member.specialization" class="input w-full !text-xs" placeholder="Especialização (opcional)" />
              <InputText v-model="member.photo" class="input w-full !text-[11px]" placeholder="URL da foto (ou carregue acima)" />
            </div>
            <button type="button" @click="removeMember(dIdx, mIdx)" class="text-red-500 hover:text-red-700 p-1" title="Remover membro">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 2: PARCEIROS NACIONAIS & INTERNACIONAIS -->
    <div v-if="activeTab === 'partners'" class="glass-card p-6 border-l-4 border-emerald-500 space-y-6">
      <div class="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <h3 class="text-lg font-bold text-slate-900 dark:text-white">Parceiros Nacionais &amp; Internacionais</h3>
        <button type="button" @click="savePartners" :disabled="saving" class="btn btn-primary !py-2 !px-5 text-xs">
          <i class="pi pi-save"></i> {{ saving ? 'A guardar...' : 'Guardar Parceiros' }}
        </button>
      </div>

      <div v-for="(group, gIdx) in partnersData" :key="group.id || gIdx" class="bg-slate-50 dark:bg-black/20 p-5 rounded-xl border border-slate-200 dark:border-white/10 space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-3">
          <div class="grid sm:grid-cols-2 gap-3 flex-1">
            <InputText v-model="group.title" class="input w-full !text-sm" placeholder="Título do grupo" />
            <InputText v-model="group.subtitle" class="input w-full !text-sm" placeholder="Subtítulo" />
          </div>
          <button type="button" @click="addPartner(gIdx)" class="btn btn-secondary !py-2 !px-3 text-xs">
            <i class="pi pi-plus"></i> Adicionar Parceiro
          </button>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div v-for="(partner, pIdx) in group.partners" :key="pIdx" class="bg-white dark:bg-[#141416] p-4 rounded-lg border border-slate-200 dark:border-white/10 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="h-12 flex-1 rounded bg-slate-100 dark:bg-white/5 flex items-center justify-center overflow-hidden px-2">
                <img v-if="partner.logo" :src="partner.logo" :alt="partner.name" class="max-h-10 w-auto object-contain" />
                <span v-else class="text-xs font-bold text-slate-400">Sem logótipo</span>
              </div>
              <label class="btn btn-secondary !py-1.5 !px-2.5 text-[11px] cursor-pointer">
                <i class="pi pi-upload"></i>
                <input type="file" class="hidden" accept="image/*" @change="uploadImage($event, `partner-${gIdx}-${pIdx}`, (url) => partner.logo = url)" />
              </label>
              <button type="button" @click="removePartner(gIdx, pIdx)" class="text-red-500 p-1">
                <i class="pi pi-trash text-xs"></i>
              </button>
            </div>
            <InputText v-model="partner.name" class="input w-full !text-xs" placeholder="Nome do parceiro" />
            <InputText v-model="partner.country" class="input w-full !text-xs" placeholder="País (ex: Moçambique, Portugal)" />
            <InputText v-model="partner.type" class="input w-full !text-xs" placeholder="Tipo (ex: Parceiro Nacional)" />
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 3: MUV GROUP & PÁGINAS DE UNIDADES -->
    <div v-if="activeTab === 'muvgroup'" class="glass-card p-6 border-l-4 border-indigo-500 space-y-6">
      <div class="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">MUV GROUP - Divisões, Unidades &amp; Páginas</h3>
          <p class="text-xs text-slate-500">Clique em "Editar Página" numa unidade para personalizar o banner, descrição e destaques.</p>
        </div>
        <button type="button" @click="saveMuvGroup" :disabled="saving" class="btn btn-primary !py-2 !px-5 text-xs">
          <i class="pi pi-save"></i> {{ saving ? 'A guardar...' : 'Guardar MUV GROUP' }}
        </button>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-4">
          <div v-for="(pillar, pIdx) in pillarsData" :key="pillar.id" class="bg-slate-50 dark:bg-black/20 p-4 rounded-xl border border-slate-200 dark:border-white/10 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <InputText v-model="pillar.title" class="input flex-1 !text-sm font-bold" />
              <button type="button" @click="addPillarUnit(pIdx)" class="btn btn-secondary !py-1.5 !px-3 text-xs">
                <i class="pi pi-plus"></i> Unidade
              </button>
            </div>
            <div class="space-y-2">
              <div v-for="(unit, uIdx) in pillar.items" :key="uIdx" class="bg-white dark:bg-[#141416] p-3 rounded-lg border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                <InputText v-model="unit.name" class="input sm:w-48 !text-xs" placeholder="Nome da unidade" />
                <InputText v-model="unit.description" class="input flex-1 !text-xs" placeholder="Descrição curta" />
                <div class="flex gap-1.5 shrink-0">
                  <button type="button" @click="selectUnitForEdit(unit.name)" class="btn btn-secondary !py-1.5 !px-2.5 text-[11px]">
                    <i class="pi pi-pencil"></i> Página
                  </button>
                  <button type="button" @click="removePillarUnit(pIdx, uIdx)" class="text-red-500 p-1.5">
                    <i class="pi pi-trash text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Unit Page Editor -->
        <div class="bg-slate-50 dark:bg-black/20 p-5 rounded-xl border border-slate-200 dark:border-white/10 h-fit sticky top-20">
          <h4 class="text-sm font-bold text-slate-900 dark:text-white mb-3">
            {{ selectedUnitSlug ? `Editar Página: ${unitForm.name}` : 'Seleccione uma unidade ("Página")' }}
          </h4>
          <div v-if="selectedUnitSlug" class="space-y-3">
            <div>
              <label class="block text-xs font-bold mb-1">Banner da Página</label>
              <div class="h-28 rounded-lg overflow-hidden bg-slate-900 mb-2">
                <img v-if="unitForm.banner" :src="unitForm.banner" class="w-full h-full object-cover" />
              </div>
              <div class="flex gap-2">
                <InputText v-model="unitForm.banner" class="input flex-1 !text-xs" placeholder="URL do banner" />
                <label class="btn btn-secondary !py-1.5 !px-3 text-xs cursor-pointer">
                  <i class="pi pi-upload"></i>
                  <input type="file" class="hidden" accept="image/*" @change="uploadImage($event, `unit-${selectedUnitSlug}`, (url) => unitForm.banner = url)" />
                </label>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Título</label>
              <InputText v-model="unitForm.name" class="input w-full !text-xs" />
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Descrição</label>
              <Textarea v-model="unitForm.description" rows="3" class="input w-full !text-xs" />
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Destaques / Capacidades (1 por linha)</label>
              <Textarea v-model="unitForm.highlightsText" rows="4" class="input w-full !text-xs" />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-xs font-bold mb-1">Texto do Botão</label>
                <InputText v-model="unitForm.ctaLabel" class="input w-full !text-xs" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Link do Botão</label>
                <InputText v-model="unitForm.ctaLink" class="input w-full !text-xs" />
              </div>
            </div>
            <button type="button" @click="applyUnitOverride" class="btn btn-primary w-full !py-2 text-xs">
              Aplicar Alterações da Página
            </button>
          </div>
          <p v-else class="text-xs text-slate-500">
            Clique no botão <strong>"Página"</strong> em qualquer unidade à esquerda para editar o banner, texto e capacidades.
          </p>
        </div>
      </div>
    </div>

    <!-- TAB 4: TRABALHOS REALIZADOS & PDFS PÚBLICOS -->
    <div v-if="activeTab === 'works'" class="glass-card p-6 border-l-4 border-amber-500 space-y-6">
      <div class="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <h3 class="text-lg font-bold text-slate-900 dark:text-white">Portefólio de Trabalhos &amp; Cartas Abonatórias (PDF)</h3>
        <button type="button" @click="saveWorksAndDocs" :disabled="saving" class="btn btn-primary !py-2 !px-5 text-xs">
          <i class="pi pi-save"></i> {{ saving ? 'A guardar...' : 'Guardar Trabalhos & PDFs' }}
        </button>
      </div>

      <!-- Consultorias & Fornecimento -->
      <div v-for="(section, sIdx) in workSectionsData" :key="section.id" class="bg-slate-50 dark:bg-black/20 p-5 rounded-xl border border-slate-200 dark:border-white/10 space-y-4">
        <div class="flex justify-between items-center gap-3">
          <h4 class="text-base font-bold text-slate-900 dark:text-white">{{ section.number }}. {{ section.title }}</h4>
          <button type="button" @click="addWorkItem(sIdx)" class="btn btn-secondary !py-1.5 !px-3 text-xs">
            <i class="pi pi-plus"></i> Adicionar Trabalho
          </button>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <div v-for="(item, iIdx) in section.items" :key="iIdx" class="bg-white dark:bg-[#141416] p-4 rounded-lg border border-slate-200 dark:border-white/10 space-y-2.5">
            <div class="flex gap-3 items-start">
              <div class="w-24 shrink-0 space-y-1.5">
                <div class="h-20 rounded bg-slate-900 overflow-hidden flex items-center justify-center">
                  <img v-if="item.image" :src="item.image" class="w-full h-full object-cover" />
                  <i v-else class="pi pi-image text-slate-500"></i>
                </div>
                <label class="btn btn-secondary !py-1 !px-2 text-[10px] w-full cursor-pointer flex items-center justify-center gap-1">
                  <i class="pi pi-upload"></i> Imagem
                  <input type="file" class="hidden" accept="image/*" @change="uploadImage($event, `work-${sIdx}-${iIdx}`, (url) => item.image = url)" />
                </label>
              </div>
              <div class="flex-1 space-y-2">
                <InputText v-model="item.title" class="input w-full !text-xs" placeholder="Título do trabalho" />
                <div class="grid grid-cols-2 gap-2">
                  <InputText v-model="item.client" class="input w-full !text-xs" placeholder="Cliente / Área" />
                  <InputText v-model="item.year" class="input w-full !text-xs" placeholder="Ano" />
                </div>
                <Textarea v-model="item.description" rows="2" class="input w-full !text-xs" placeholder="Descrição" />
              </div>
              <button type="button" @click="removeWorkItem(sIdx, iIdx)" class="text-red-500 p-1">
                <i class="pi pi-trash text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- PDFs Públicos -->
      <div class="bg-slate-50 dark:bg-black/20 p-5 rounded-xl border border-slate-200 dark:border-white/10 space-y-4">
        <div class="flex justify-between items-center gap-3">
          <h4 class="text-base font-bold text-slate-900 dark:text-white">Cartas Abonatórias &amp; Relatórios Públicos (PDF)</h4>
          <button type="button" @click="addDocument" class="btn btn-secondary !py-1.5 !px-3 text-xs">
            <i class="pi pi-plus"></i> Adicionar PDF
          </button>
        </div>
        <div class="grid md:grid-cols-2 gap-3">
          <div v-for="(doc, dIdx) in docsData" :key="doc.id || dIdx" class="bg-white dark:bg-[#141416] p-4 rounded-lg border border-slate-200 dark:border-white/10 space-y-2">
            <div class="flex justify-between items-center gap-2">
              <InputText v-model="doc.title" class="input flex-1 !text-xs" placeholder="Título do documento" />
              <button type="button" @click="removeDocument(dIdx)" class="text-red-500 p-1">
                <i class="pi pi-trash text-xs"></i>
              </button>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <InputText v-model="doc.category" class="input w-full !text-xs" placeholder="Categoria" />
              <InputText v-model="doc.url" class="input w-full !text-xs" placeholder="/docs/... ou https://..." />
            </div>
            <Textarea v-model="doc.description" rows="2" class="input w-full !text-xs" placeholder="Descrição curta" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
