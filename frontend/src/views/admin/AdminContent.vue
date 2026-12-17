<script setup>
import { ref, onMounted } from 'vue'
import { useContentStore } from '@/stores/content'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Dropdown from 'primevue/dropdown'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import { extractYouTubeId, getYouTubeThumbnailUrl, mergeYouTubeShorts } from '@/utils/youtube'
import { DEFAULT_MUV_SYSTEMS } from '@/utils/muvSystems'
import AdminCmsManager from '@/components/admin/AdminCmsManager.vue'

const contentStore = useContentStore()
const toast = useToast()
const confirmation = useConfirm()

const banners = ref([])
const services = ref([])
const workshops = ref([])
const projects = ref([])
const products = ref([])
const galleryPhotos = ref([])
const loading = ref(true)

const showBannerDialog = ref(false)
const showServiceDialog = ref(false)
const showWorkshopDialog = ref(false)
const showProjectDialog = ref(false)
const showGalleryDialog = ref(false)
const productDialog = ref(false)
const editingItem = ref(null)
const editingProduct = ref(null)
const editingGalleryPhoto = ref(null)

const productForm = ref({
  name: '',
  description: '',
  price: 0,
  category: 'other',
  images: [],
  stock: 0,
  order: 0
})

const topAnnouncement = ref({
    active: false,
    messages: [ { text: '', link: '' } ]
})

const aboutUsSetting = ref({
   title: 'MUV Educação e Engenharia',
   description: 'A MUV é uma empresa moçambicana especializada em Educação...',
   image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600',
   mission: 'Contribuir...',
   vision: 'Ser reconhecida...',
   values: 'Excelência Educacional, Inovação, Colaboração, Integridade, Sustentabilidade'
})

const partnersSetting = ref([])
const youtubeShortsSetting = ref([])
const savingShorts = ref(false)
const muvSystemsSetting = ref([])
const impactStatsSetting = ref([
    { label: 'Empresas Transformadas', value: '50', icon: 'pi pi-building' },
    { label: 'Projetos GIS Concluídos', value: '100', icon: 'pi pi-map' },
    { label: 'Países Atendidos', value: '10', icon: 'pi pi-globe' }
])

const productCategoriesSetting = ref([])
const projectCategoriesSetting = ref([])

const bannerForm = ref({
  title: { pt: '', en: '' },
  subtitle: { pt: '', en: '' },
  ctaText: { pt: '', en: '' },
  ctaLink: '',
  image: '',
  type: 'home'
})

const serviceForm = ref({
  title: { pt: '', en: '' },
  description: { pt: '', en: '' },
  icon: 'pi pi-briefcase',
  category: 'consultoria',
  slug: '',
  image: ''
})

const workshopForm = ref({
  title: { pt: '', en: '' },
  description: { pt: '', en: '' },
  date: '',
  location: { pt: '', en: '' },
  image: '',
  link: '',
  isActive: true
})

const projectForm = ref({
  title: '',
  category: 'web',
  description: '',
  images: [],
  tags: '',
  link: '#',
  order: 0
})

const galleryForm = ref({
  title: '',
  description: '',
  image: '',
  imagePublicId: '',
  location: '',
  category: 'campo',
  isPublished: true,
  order: 0
})

import api from '@/services/api'

async function loadData() {
  loading.value = true
  banners.value = await contentStore.fetchHomeBanners()
  services.value = await contentStore.fetchServices()
  projects.value = await contentStore.fetchProjects()
  products.value = await contentStore.fetchProducts()
  // Load gallery photos
  try {
    const galleryRes = await api.get('/gallery/admin/all')
    if (galleryRes.data.success) galleryPhotos.value = galleryRes.data.data.photos
  } catch (e) {
    console.error('Gallery load error:', e)
  }
   try {
     const [wsRes, setRes, aboutRes, partnersRes, impactStatsRes, prodCatsRes, projCatsRes, shortsRes, systemsRes] = await Promise.all([
        api.get('/workshops'),
        api.get('/content/settings/top_announcement'),
        api.get('/content/settings/about_us').catch(() => ({ data: { data: { setting: null } } })),
        api.get('/content/settings/partners').catch(() => ({ data: { data: { setting: null } } })),
        api.get('/content/settings/impact_stats').catch(() => ({ data: { data: { setting: null } } })),
        api.get('/content/settings/product_categories').catch(() => ({ data: { data: { setting: null } } })),
        api.get('/content/settings/project_categories').catch(() => ({ data: { data: { setting: null } } })),
        api.get('/content/settings/youtube_shorts').catch(() => ({ data: { data: { setting: null } } })),
        api.get('/content/settings/muv_systems').catch(() => ({ data: { data: { setting: null } } }))
     ])
     workshops.value = wsRes.data.data.workshops
     
     if (setRes.data.data.setting && setRes.data.data.setting.value) {
         const savedSetting = setRes.data.data.setting.value
         if (savedSetting.messages && savedSetting.messages.length > 0) {
             topAnnouncement.value = savedSetting
         } else {
             topAnnouncement.value = {
                 active: savedSetting.active,
                 messages: [{ text: savedSetting.text || '', link: savedSetting.link || '' }]
             }
         }
     }
     
     if (aboutRes.data.data.setting && aboutRes.data.data.setting.value) {
         const s = aboutRes.data.data.setting.value
         aboutUsSetting.value = {
             title: s.title || '',
             description: s.description || '',
             image: s.image || '',
             mission: s.mission || '',
             vision: s.vision || '',
             values: Array.isArray(s.values) ? s.values.join(', ') : (s.values || '')
         }
     }

     if (partnersRes.data.data.setting && partnersRes.data.data.setting.value) {
         partnersSetting.value = partnersRes.data.data.setting.value;
     } else {
         partnersSetting.value = [];
     }

     if (impactStatsRes.data.data.setting && impactStatsRes.data.data.setting.value) {
         impactStatsSetting.value = impactStatsRes.data.data.setting.value;
     }

     if (prodCatsRes.data.data.setting && prodCatsRes.data.data.setting.value) {
         productCategoriesSetting.value = prodCatsRes.data.data.setting.value;
     } else {
         productCategoriesSetting.value = [
           { id: 'solar', label: 'Solar' },
           { id: 'lighting', label: 'Iluminação' },
           { id: 'accessories', label: 'Acessórios' },
           { id: 'other', label: 'Outros' }
         ];
     }

     if (projCatsRes.data.data.setting && projCatsRes.data.data.setting.value) {
         projectCategoriesSetting.value = projCatsRes.data.data.setting.value;
     } else {
         projectCategoriesSetting.value = [
           { id: 'web', label: 'WEB / APPS' },
           { id: 'consultorias', label: 'Consultorias' },
           { id: 'fornecimento', label: 'Fornecimento de Bens e Materiais' },
           { id: 'manutencao', label: 'Montagem e Manutenção' }
         ];
     }

     youtubeShortsSetting.value = mergeYouTubeShorts(shortsRes.data.data.setting?.value).map(item => ({
       title: item.title || '',
       url: item.url || '',
       active: item.active !== false
     }))

     const rawSystems = (systemsRes.data.data.setting && Array.isArray(systemsRes.data.data.setting.value))
       ? systemsRes.data.data.setting.value
       : DEFAULT_MUV_SYSTEMS

     muvSystemsSetting.value = rawSystems.map(item => ({
       title: item.title || '',
       subtitle: item.subtitle || '',
       category: item.category || 'Plataforma Digital',
       description: item.description || '',
       link: item.link || '',
       image: item.image || '',
       tagsText: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
       active: item.active !== false
     }))
  } catch (e) {
     console.error('Error loading extra data:', e)
  }
  loading.value = false
}

// =============================================
// Gallery Photo CRUD Functions
// =============================================

function openNewGalleryPhoto() {
  editingGalleryPhoto.value = null
  galleryForm.value = { title: '', description: '', image: '', imagePublicId: '', location: '', category: 'campo', isPublished: true, order: 0 }
  showGalleryDialog.value = true
}

function editGalleryPhoto(photo) {
  editingGalleryPhoto.value = photo
  galleryForm.value = { ...photo }
  showGalleryDialog.value = true
}

async function saveGalleryPhoto() {
  if (!galleryForm.value.image) {
    toast.add({ severity: 'warn', summary: 'Atenção', detail: 'É necessário fazer upload de uma imagem', life: 3000 })
    return
  }
  try {
    if (editingGalleryPhoto.value) {
      await api.put(`/gallery/${editingGalleryPhoto.value._id}`, galleryForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Foto atualizada', life: 3000 })
    } else {
      await api.post('/gallery', galleryForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Foto adicionada à galeria', life: 3000 })
    }
    showGalleryDialog.value = false
    const galleryRes = await api.get('/gallery/admin/all')
    if (galleryRes.data.success) galleryPhotos.value = galleryRes.data.data.photos
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar foto', life: 3000 })
  }
}

function confirmDeleteGalleryPhoto(id) {
  confirmation.require({
    message: 'Tem a certeza que deseja eliminar esta foto da galeria?',
    header: 'Confirmação de Eliminação',
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: async () => {
      try {
        await api.delete(`/gallery/${id}`)
        toast.add({ severity: 'success', summary: 'Eliminada', detail: 'Foto removida da galeria', life: 3000 })
        const galleryRes = await api.get('/gallery/admin/all')
        if (galleryRes.data.success) galleryPhotos.value = galleryRes.data.data.photos
      } catch (err) {
        toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao eliminar foto', life: 3000 })
      }
    }
  })
}

async function saveCategories() {
  try {
      await Promise.all([
          api.put('/content/settings/product_categories', { value: productCategoriesSetting.value }),
          api.put('/content/settings/project_categories', { value: projectCategoriesSetting.value })
      ])
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Categorias atualizadas', life: 3000 })
  } catch (err) {
      toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar categorias', life: 3000 })
  }
}

function addProductCategory() {
    productCategoriesSetting.value.push({ id: '', label: '' })
}
function removeProductCategory(idx) {
  confirmation.require({
    message: 'Deseja remover esta categoria de produtos?',
    header: 'Confirmar Remoção',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      productCategoriesSetting.value.splice(idx, 1)
    }
  })
}

function addProjectCategory() {
    projectCategoriesSetting.value.push({ id: '', label: '' })
}
function removeProjectCategory(idx) {
  confirmation.require({
    message: 'Deseja remover esta categoria de projetos?',
    header: 'Confirmar Remoção',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      projectCategoriesSetting.value.splice(idx, 1)
    }
  })
}

async function saveImpactStats() {
  try {
      await api.put('/content/settings/impact_stats', { value: impactStatsSetting.value })
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Números de impacto atualizados', life: 3000 })
  } catch (err) {
      toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar números', life: 3000 })
  }
}

function addImpactStat() {
    impactStatsSetting.value.push({ label: '', value: '', icon: 'pi pi-chart-bar' })
}

function removeImpactStat(idx) {
  confirmation.require({
    message: 'Deseja remover esta estatística de impacto?',
    header: 'Confirmar Remoção',
    icon: 'pi pi-info-circle',
    accept: () => {
      impactStatsSetting.value.splice(idx, 1)
    }
  })
}

// Product Actions
function openNewProduct() {
  editingProduct.value = null
  productForm.value = { name: '', description: '', price: 0, category: 'other', images: [], stock: 0, order: 0 }
  productDialog.value = true
}

function editProduct(product) {
  editingProduct.value = product
  productForm.value = { ...product, images: product.images || [] }
  productDialog.value = true
}

async function saveProduct() {
  try {
    if (editingProduct.value) {
      await contentStore.updateProduct(editingProduct.value._id, productForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Produto atualizado', life: 3000 })
    } else {
      await contentStore.createProduct(productForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Produto criado', life: 3000 })
    }
    productDialog.value = false
    products.value = await contentStore.fetchProducts()
  } catch (err) {
    console.error('Save product error:', err)
    const errorMsg = err.response?.data?.message || 'Falha ao guardar produto'
    toast.add({ severity: 'error', summary: 'Erro', detail: errorMsg, life: 5000 })
  }
}

function confirmDeleteProduct(id) {
  confirmation.require({
    message: 'Tem a certeza que deseja eliminar este produto? Esta ação não pode ser desfeita.',
    header: 'Confirmação de Eliminação',
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: async () => {
      try {
        await contentStore.deleteProduct(id)
        toast.add({ severity: 'success', summary: 'Removido', detail: 'Produto eliminado com sucesso', life: 3000 })
        products.value = await contentStore.fetchProducts()
      } catch (err) {
        toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao eliminar produto', life: 3000 })
      }
    }
  })
}

function removeProductImage(idx) {
  productForm.value.images.splice(idx, 1)
}

async function saveAnnouncement() {
  try {
      await api.put('/content/settings/top_announcement', { value: topAnnouncement.value })
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Barra de Novidade atualizada', life: 3000 })
  } catch (err) {
      toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar novidade', life: 3000 })
  }
}

async function saveAboutUs() {
  try {
      const payload = { 
         ...aboutUsSetting.value, 
         values: aboutUsSetting.value.values.split(',').map(v => v.trim()).filter(v => v) 
      };
      await api.put('/content/settings/about_us', { value: payload })
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Identidade atualizada', life: 3000 })
  } catch (err) {
      toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar identidade', life: 3000 })
  }
}

async function savePartners() {
  try {
      await api.put('/content/settings/partners', { value: partnersSetting.value })
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Parceiros atualizados', life: 3000 })
  } catch (err) {
      toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar parceiros', life: 3000 })
  }
}

function addPartner() {
    partnersSetting.value.push({ name: '', image: '' })
}

function removePartner(idx) {
  confirmation.require({
    message: 'Deseja remover este parceiro da lista?',
    header: 'Confirmar Remoção',
    icon: 'pi pi-info-circle',
    accept: () => {
      partnersSetting.value.splice(idx, 1)
    }
  })
}

async function saveYoutubeShorts() {
  const invalid = youtubeShortsSetting.value.some(s => !extractYouTubeId(s.url))
  if (invalid) {
    toast.add({ severity: 'warn', summary: 'Link inválido', detail: 'Verifique os links do YouTube antes de guardar.', life: 4000 })
    return
  }
  savingShorts.value = true
  try {
    await api.put('/content/settings/youtube_shorts', { value: youtubeShortsSetting.value })
    toast.add({ severity: 'success', summary: 'Sucesso', detail: 'YouTube Shorts atualizados no site!', life: 3000 })
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar YouTube Shorts', life: 3000 })
  } finally {
    savingShorts.value = false
  }
}

function addYoutubeShort() {
  youtubeShortsSetting.value.unshift({ title: '', url: '', active: true })
}

function moveYoutubeShort(idx, direction) {
  const target = idx + direction
  if (target < 0 || target >= youtubeShortsSetting.value.length) return
  const list = [...youtubeShortsSetting.value]
  const [item] = list.splice(idx, 1)
  list.splice(target, 0, item)
  youtubeShortsSetting.value = list
}

function removeYoutubeShort(idx) {
  confirmation.require({
    message: 'Deseja remover este YouTube Short da página inicial?',
    header: 'Confirmar Remoção',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      youtubeShortsSetting.value.splice(idx, 1)
    }
  })
}

async function saveMuvSystems() {
  const missingTitle = muvSystemsSetting.value.some(s => !s.title || !s.title.trim())
  if (missingTitle) {
    toast.add({ severity: 'warn', summary: 'Atenção', detail: 'Todos os sistemas precisam de um título.', life: 3500 })
    return
  }
  try {
    const payload = muvSystemsSetting.value.map(item => ({
      title: item.title.trim(),
      subtitle: (item.subtitle || '').trim(),
      category: (item.category || 'Plataforma Digital').trim(),
      description: (item.description || '').trim(),
      link: (item.link || '#').trim(),
      image: (item.image || '').trim(),
      tags: (item.tagsText || '').split(',').map(t => t.trim()).filter(Boolean),
      active: item.active !== false
    }))
    await api.put('/content/settings/muv_systems', { value: payload })
    toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Sistemas MUV atualizados na Home e no Portfólio!', life: 3000 })
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Falha ao guardar sistemas MUV', life: 3000 })
  }
}

function addMuvSystem() {
  muvSystemsSetting.value.unshift({
    title: '',
    subtitle: '',
    category: 'Plataforma Digital',
    description: '',
    link: '',
    image: '',
    tagsText: '',
    active: true
  })
}

function moveMuvSystem(idx, direction) {
  const target = idx + direction
  if (target < 0 || target >= muvSystemsSetting.value.length) return
  const list = [...muvSystemsSetting.value]
  const [item] = list.splice(idx, 1)
  list.splice(target, 0, item)
  muvSystemsSetting.value = list
}

function removeMuvSystem(idx) {
  confirmation.require({
    message: 'Deseja remover este sistema da lista?',
    header: 'Confirmar Remoção',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      muvSystemsSetting.value.splice(idx, 1)
    }
  })
}

function addAnnouncementMessage() {
    topAnnouncement.value.messages.push({ text: '', link: '' })
}

function removeAnnouncementMessage(idx) {
    if (topAnnouncement.value.messages.length > 1) {
        confirmation.require({
            message: 'Deseja remover esta mensagem do anúncio?',
            header: 'Confirmar Remoção',
            icon: 'pi pi-info-circle',
            accept: () => {
                topAnnouncement.value.messages.splice(idx, 1)
            }
        })
    }
}

function openNewBanner() {
  editingItem.value = null
  bannerForm.value = {
    title: { pt: '', en: '' },
    subtitle: { pt: '', en: '' },
    ctaText: { pt: 'Ver Cursos', en: 'See Courses' },
    ctaLink: '/courses',
    image: '',
    type: 'home'
  }
  showBannerDialog.value = true
}

function openNewService() {
  editingItem.value = null
  serviceForm.value = {
    title: { pt: '', en: '' },
    description: { pt: '', en: '' },
    icon: 'pi pi-briefcase',
    category: 'consultoria',
    slug: '',
    image: ''
  }
  showServiceDialog.value = true
}

async function saveBanner() {
  try {
    if (editingItem.value) {
      await contentStore.updateBanner(editingItem.value._id, bannerForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Banner atualizado', life: 3000 })
    } else {
      await contentStore.createBanner(bannerForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Banner criado', life: 3000 })
    }
    try { localStorage.removeItem('muv-home-banners-v1') } catch (e) {}
    showBannerDialog.value = false
    loadData()
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao guardar banner', life: 3000 })
  }
}

async function saveService() {
  try {
    if (editingItem.value) {
      await contentStore.updateService(editingItem.value._id, serviceForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Serviço atualizado', life: 3000 })
    } else {
      await contentStore.createService(serviceForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Serviço criado', life: 3000 })
    }
    showServiceDialog.value = false
    loadData()
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao guardar serviço', life: 3000 })
  }
}

function editBanner(banner) {
  editingItem.value = banner
  bannerForm.value = { ...banner }
  showBannerDialog.value = true
}

function editService(service) {
  editingItem.value = service
  serviceForm.value = { ...service }
  showServiceDialog.value = true
}

function openNewWorkshop() {
  editingItem.value = null
  workshopForm.value = {
    title: { pt: '', en: '' },
    description: { pt: '', en: '' },
    date: '',
    location: { pt: 'Online / Zoom', en: 'Online / Zoom' },
    image: '/images/courses/ai-business.jpg',
    link: '',
    isActive: true
  }
  showWorkshopDialog.value = true
}

async function saveWorkshop() {
  try {
    if (editingItem.value) {
      await api.put(`/workshops/${editingItem.value._id}`, workshopForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Workshop atualizado', life: 3000 })
    } else {
      await api.post('/workshops', workshopForm.value)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Workshop criado', life: 3000 })
    }
    showWorkshopDialog.value = false
    loadData()
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao guardar workshop', life: 3000 })
  }
}

function editWorkshop(workshop) {
  editingItem.value = workshop
  workshopForm.value = { ...workshop }
  showWorkshopDialog.value = true
}

function confirmDeleteWorkshop(workshop) {
  confirmation.require({
    message: 'Tem a certeza que deseja eliminar este workshop?',
    header: 'Confirmação',
    icon: 'pi pi-exclamation-triangle',
    accept: async () => {
      await api.delete(`/workshops/${workshop._id}`)
      loadData()
      toast.add({ severity: 'success', summary: 'Eliminado', detail: 'Workshop removido', life: 3000 })
    }
  })
}

function confirmDeleteBanner(banner) {
  confirmation.require({
    message: 'Tem a certeza que deseja eliminar este banner?',
    header: 'Confirmação',
    icon: 'pi pi-exclamation-triangle',
    accept: async () => {
      await contentStore.deleteBanner(banner._id)
      try { localStorage.removeItem('muv-home-banners-v1') } catch (e) {}
      loadData()
      toast.add({ severity: 'success', summary: 'Eliminado', detail: 'Banner removido', life: 3000 })
    }
  })
}

function confirmDeleteService(service) {
  confirmation.require({
    message: 'Tem a certeza que deseja eliminar este serviço?',
    header: 'Confirmação',
    icon: 'pi pi-exclamation-triangle',
    accept: async () => {
      await contentStore.deleteService(service._id)
      loadData()
      toast.add({ severity: 'success', summary: 'Eliminado', detail: 'Serviço removido', life: 3000 })
    }
  })
}

function openNewProject() {
  editingItem.value = null
  projectForm.value = {
    title: '',
    category: 'web',
    description: '',
    images: [],
    tags: '',
    link: '#',
    order: 0
  }
  showProjectDialog.value = true
}

async function saveProject() {
  try {
    const payload = {
      ...projectForm.value,
      tags: typeof projectForm.value.tags === 'string' 
        ? projectForm.value.tags.split(',').map(t => t.trim()).filter(t => t)
        : projectForm.value.tags
    }
    
    if (editingItem.value) {
      await contentStore.updateProject(editingItem.value._id, payload)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Projeto atualizado', life: 3000 })
    } else {
      await contentStore.createProject(payload)
      toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Projeto criado', life: 3000 })
    }
    showProjectDialog.value = false
    loadData()
  } catch (err) {
    console.error('Save project error:', err)
    const errorMsg = err.response?.data?.message || 'Falha ao guardar projeto'
    toast.add({ severity: 'error', summary: 'Erro', detail: errorMsg, life: 5000 })
  }
}

function editProject(project) {
  editingItem.value = project
  projectForm.value = { 
    ...project,
    images: project.images || [],
    tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags
  }
  showProjectDialog.value = true
}

function confirmDeleteProject(project) {
  confirmation.require({
    message: 'Tem a certeza que deseja eliminar este projeto do portfólio?',
    header: 'Confirmação',
    icon: 'pi pi-exclamation-triangle',
    accept: async () => {
      await contentStore.deleteProject(project._id)
      loadData()
      toast.add({ severity: 'success', summary: 'Eliminado', detail: 'Projeto removido', life: 3000 })
    }
  })
}

function removeProjectImage(idx) {
  projectForm.value.images.splice(idx, 1)
}

const uploading = ref(false)
const uploadProgress = ref(0)

async function handleFileUpload(event, type) {
  const file = event.target.files[0]
  if (!file) return

  const formData = new FormData()
  formData.append('image', file)
  
  uploading.value = true
  try {
    let endpoint = '/upload/banner'
    if (type === 'workshop') endpoint = '/upload/workshop'
    if (type === 'product') endpoint = '/upload/product'
    if (type === 'project' || type.startsWith('system-')) endpoint = '/upload/course-image' // Reuse course image for projects & systems
    if (type === 'gallery') endpoint = '/upload/gallery'

    const res = await api.post(endpoint, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        uploadProgress.value = percentCompleted
      }
    })
    
    if (type === 'banner' || type === 'service') {
      if (type === 'service') {
        serviceForm.value.image = res.data.data.url
      } else {
        bannerForm.value.image = res.data.data.url
      }
    } else if (type === 'about') {
      aboutUsSetting.value.image = res.data.data.url
    } else if (type === 'project') {
      if (!projectForm.value.images) projectForm.value.images = []
      projectForm.value.images.push(res.data.data.url)
    } else if (type === 'product') {
      if (!productForm.value.images) productForm.value.images = []
      productForm.value.images.push(res.data.data.url)
    } else if (type === 'gallery') {
      galleryForm.value.image = res.data.data.url
      galleryForm.value.imagePublicId = res.data.data.publicId
    } else if (type.startsWith('partner-')) {
      const idx = parseInt(type.split('-')[1])
      partnersSetting.value[idx].image = res.data.data.url
    } else if (type.startsWith('system-')) {
      const idx = parseInt(type.split('-')[1])
      muvSystemsSetting.value[idx].image = res.data.data.url
    } else {
      workshopForm.value.image = res.data.data.url
    }
    toast.add({ severity: 'info', summary: 'Upload concluído', detail: 'Imagem carregada com sucesso', life: 3000 })
  } catch (err) {
    toast.add({ severity: 'error', summary: 'Erro de Upload', detail: 'Falha ao carregar imagem', life: 3000 })
  } finally {
    uploading.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <div class="p-4 sm:p-8 max-w-7xl mx-auto pb-20">
    <div class="flex justify-between items-center mb-10">
      <div>
        <h1 class="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">Gestão de Conteúdo</h1>
        <p class="text-slate-600 dark:text-slate-400">Gira os banners, workshops, serviços da MUV e configurações globais.</p>
      </div>
    </div>

    <!-- Top Announcement Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-megaphone text-accent-500 dark:text-accent-400"></i>
          Barra de Novidade (Topo)
        </h2>
        <button @click="saveAnnouncement" class="btn btn-accent !py-2 !px-6 text-sm shadow-[0_0_15px_rgba(234,179,8,0.3)]">
          <i class="pi pi-save"></i> Guardar Divulgação
        </button>
      </div>
      <div class="glass-card p-6 border-l-4 border-accent-500">
          <div class="flex items-center justify-between mb-4 pb-4 border-b border-slate-200 dark:border-white/5">
              <label class="flex items-center gap-3 cursor-pointer p-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                  <div class="relative">
                      <input type="checkbox" v-model="topAnnouncement.active" class="sr-only peer">
                      <div class="w-11 h-6 bg-slate-200 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-500"></div>
                  </div>
                  <span class="text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">{{ topAnnouncement.active ? 'Ativado (Online)' : 'Desativado (Oculto)' }}</span>
              </label>
              <button @click="addAnnouncementMessage" class="btn btn-secondary !p-2 text-xs">
                  <i class="pi pi-plus"></i> Adicionar Registo
              </button>
          </div>

          <div class="space-y-4">
              <div v-for="(msg, index) in topAnnouncement.messages" :key="index" class="flex flex-col md:flex-row gap-4 items-end bg-slate-50 dark:bg-black/20 p-4 rounded-xl border border-slate-200 dark:border-white/5 relative group">
                  <div class="flex-1 w-full">
                      <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Mensagem a Apresentar {{ index + 1 }}</label>
                      <InputText v-model="msg.text" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="Ex: 🔥 Promoção Especial de Verão!" />
                  </div>
                  <div class="flex-1 w-full relative">
                      <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Link do Botão (Opcional)</label>
                      <div class="flex gap-2">
                        <InputText v-model="msg.link" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white flex-1" placeholder="Ex: /courses ou https://link.com" />
                        <button v-if="topAnnouncement.messages.length > 1" @click="removeAnnouncementMessage(index)" class="btn bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 hover:bg-red-500 hover:text-white !p-2 w-10 flex items-center justify-center transition-all" title="Remover registo">
                            <i class="pi pi-trash"></i>
                        </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </section>

    <!-- Nossa Identidade Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-id-card text-primary-500 dark:text-primary-400"></i>
          A Nossa Identidade
        </h2>
        <button @click="saveAboutUs" class="btn btn-primary !py-2 !px-6 text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <i class="pi pi-save"></i> Guardar Alterações
        </button>
      </div>
      <div class="glass-card p-6 border-l-4 border-primary-500">
          <div class="grid sm:grid-cols-2 gap-6 mb-4">
              <div class="field">
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Título Principal</label>
                  <InputText v-model="aboutUsSetting.title" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="MUV Educação e Engenharia" />
              </div>
              <div class="field">
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Imagem Representativa</label>
                  <div class="flex gap-2">
                      <InputText v-model="aboutUsSetting.image" class="input w-full !bg-slate-50 dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white cursor-not-allowed" placeholder="URL da Imagem..." disabled />
                      <label class="btn btn-secondary !py-2 !px-4 cursor-pointer flex items-center gap-2 border-slate-300 dark:border-white/10 text-slate-700 dark:text-white">
                          <i v-if="uploading" class="pi pi-spin pi-spinner"></i>
                          <i v-else class="pi pi-upload"></i>
                          <input type="file" @change="handleFileUpload($event, 'about')" class="hidden" accept="image/*" />
                      </label>
                  </div>
              </div>
          </div>
          <div class="field mb-4">
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Texto de Apresentação (descrição longa)</label>
              <Textarea v-model="aboutUsSetting.description" rows="4" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" />
          </div>
          <div class="grid sm:grid-cols-2 gap-6 mb-4">
              <div class="field">
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Missão</label>
                  <Textarea v-model="aboutUsSetting.mission" rows="3" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" />
              </div>
              <div class="field">
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Visão</label>
                  <Textarea v-model="aboutUsSetting.vision" rows="3" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" />
              </div>
          </div>
          <div class="field">
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Valores (Separados por vírgula)</label>
              <InputText v-model="aboutUsSetting.values" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="Inovação, Qualidade, União..." />
          </div>
      </div>
    </section>

    <!-- MUV Shop Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-shopping-bag text-primary-500 dark:text-primary-400"></i>
          MUV Shop (Produtos & Estatísticas)
        </h2>
        <button @click="openNewProduct" class="btn btn-primary !py-2 !px-6 text-sm">
          <i class="pi pi-plus"></i> Novo Produto
        </button>
      </div>

      <!-- Quick Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div class="glass-card p-6 border-l-4 border-primary-500">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Total de Cliques (Interesse)</span>
          <div class="text-3xl font-display font-bold text-slate-900 dark:text-white">
            {{ products.reduce((acc, p) => acc + (p.stats?.clicks || 0), 0) }}
          </div>
          <p class="text-[10px] text-slate-500 mt-2">Número total de vezes que clientes clicaram em "Comprar via WhatsApp"</p>
        </div>
        <div class="glass-card p-6 border-l-4 border-accent-500">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Produto Mais Clicado</span>
          <div class="text-xl font-bold text-slate-900 dark:text-white truncate">
            {{ products.length ? [...products].sort((a,b) => (b.stats?.clicks||0) - (a.stats?.clicks||0))[0].name : '---' }}
          </div>
          <p class="text-[10px] text-slate-500 mt-2">O seu produto campeão em interesse de compra.</p>
        </div>
        <div class="glass-card p-6 border-l-4 border-blue-500">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Valor Estimado em Conversão</span>
          <div class="text-xl font-bold text-slate-900 dark:text-white">
            {{ new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(products.reduce((acc, p) => acc + (p.price * (p.stats?.clicks || 0)), 0)) }}
          </div>
          <p class="text-[10px] text-slate-500 mt-2">Valor potencial se todos os cliques resultassem em venda (1 Qtd).</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="product in products" :key="product._id" class="glass-card overflow-hidden group">
          <div class="relative h-40 overflow-hidden">
            <img :src="product.images?.[0] || product.image || 'https://images.unsplash.com/photo-1509391366360-fe19a78e729b?auto=format&fit=crop&w=800&q=80'" :alt="product.name" class="w-full h-full object-cover group-hover:scale-110 transition-all" />
            <div class="absolute top-2 right-2">
               <span class="badge badge-success text-[8px] !px-2 flex items-center gap-1">
                 <i class="pi pi-eye text-[8px]"></i> {{ product.stats?.clicks || 0 }} Cliques
               </span>
            </div>
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
              <button @click="editProduct(product)" class="btn btn-secondary !p-2 rounded-full"><i class="pi pi-pencil"></i></button>
              <button @click="confirmDeleteProduct(product._id)" class="btn bg-red-500 text-white border-none !p-2 rounded-full"><i class="pi pi-trash"></i></button>
            </div>
          </div>
          <div class="p-4">
            <h3 class="font-bold text-slate-900 dark:text-white truncate">{{ product.name }}</h3>
            <div class="flex justify-between items-center mt-1">
              <p class="text-xs text-primary-500 font-bold">{{ product.price }} MT</p>
              <p class="text-[10px] text-slate-400">Stock: {{ product.stock }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contador de Impacto Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-chart-bar text-primary-500 dark:text-primary-400"></i>
          Contador de Impacto (Números Reais)
        </h2>
        <button @click="saveImpactStats" class="btn btn-primary !py-2 !px-6 text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <i class="pi pi-save"></i> Guardar Números
        </button>
      </div>
      <div class="glass-card p-6 border-l-4 border-primary-500">
          <div class="flex items-center justify-between mb-4 pb-4 border-b border-slate-200 dark:border-white/5">
              <span class="text-sm text-slate-600 dark:text-slate-400">Estes números serão animados na página de portfólio para mostrar o impacto da MUV.</span>
              <button @click="addImpactStat" class="btn btn-secondary !p-2 text-xs">
                  <i class="pi pi-plus"></i> Adicionar Estatística
              </button>
          </div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div v-for="(stat, index) in impactStatsSetting" :key="index" class="bg-slate-50 dark:bg-black/20 p-4 rounded-xl border border-slate-200 dark:border-white/5 relative group">
                  <div class="field mb-3">
                      <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Rótulo / Descrição</label>
                      <InputText v-model="stat.label" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="Ex: Projetos GIS" />
                  </div>
                  <div class="flex gap-2">
                      <div class="flex-1">
                          <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Valor (Número)</label>
                          <InputText v-model="stat.value" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="Ex: 100" />
                      </div>
                      <div class="w-16">
                          <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Ícone</label>
                          <InputText v-model="stat.icon" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="pi-..." />
                      </div>
                      <div class="pt-5">
                          <button @click="removeImpactStat(index)" class="btn bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 hover:bg-red-500 hover:text-white !p-2 transition-all">
                              <i class="pi pi-trash"></i>
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </section>
    <!-- Gestão de Categorias Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-tags text-indigo-500"></i>
          Gestão de Categorias Dinâmicas
        </h2>
        <button @click="saveCategories" class="btn btn-primary !py-2 !px-6 text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <i class="pi pi-save"></i> Guardar Categorias
        </button>
      </div>

      <div class="grid lg:grid-cols-2 gap-8">
        <!-- Categorias de Loja -->
        <div class="glass-card p-6 border-l-4 border-emerald-500">
          <div class="flex items-center justify-between mb-6">
            <h3 class="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <i class="pi pi-shopping-cart text-emerald-500"></i>
              Categorias da Loja (Shop)
            </h3>
            <button @click="addProductCategory" class="btn btn-secondary !p-1.5 !px-3 text-[10px]">
              <i class="pi pi-plus"></i> Novo
            </button>
          </div>
          <div class="space-y-3">
            <div v-for="(cat, idx) in productCategoriesSetting" :key="idx" class="flex gap-2 items-center bg-slate-50 dark:bg-white/5 p-2 rounded-lg border border-slate-200 dark:border-white/5">
              <div class="flex-1 min-w-0">
                <InputText v-model="cat.id" class="input w-full !text-[10px] !py-1 !p-2 !bg-transparent border-slate-200 dark:border-white/10" placeholder="ID (ex: solar)" />
              </div>
              <div class="flex-[2] min-w-0">
                <InputText v-model="cat.label" class="input w-full !text-xs !py-1 !p-2 !bg-transparent border-slate-200 dark:border-white/10" placeholder="Etiqueta (ex: Solar)" />
              </div>
              <button @click="removeProductCategory(idx)" class="btn bg-red-100 dark:bg-red-500/10 text-red-500 !p-1.5 rounded-lg hover:bg-red-500 hover:text-white transition-all text-xs">
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Categorias de Portfólio -->
        <div class="glass-card p-6 border-l-4 border-indigo-500">
          <div class="flex items-center justify-between mb-6">
            <h3 class="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <i class="pi pi-briefcase text-indigo-500"></i>
              Categorias do Portfólio
            </h3>
            <button @click="addProjectCategory" class="btn btn-secondary !p-1.5 !px-3 text-[10px]">
              <i class="pi pi-plus"></i> Novo
            </button>
          </div>
          <div class="space-y-3">
            <div v-for="(cat, idx) in projectCategoriesSetting" :key="idx" class="flex gap-2 items-center bg-slate-50 dark:bg-white/5 p-2 rounded-lg border border-slate-200 dark:border-white/5">
              <div class="flex-1 min-w-0">
                <InputText v-model="cat.id" class="input w-full !text-[10px] !py-1 !p-2 !bg-transparent border-slate-200 dark:border-white/10" placeholder="ID (ex: web)" />
              </div>
              <div class="flex-[2] min-w-0">
                <InputText v-model="cat.label" class="input w-full !text-xs !py-1 !p-2 !bg-transparent border-slate-200 dark:border-white/10" placeholder="Etiqueta (ex: Web Apps)" />
              </div>
              <button @click="removeProjectCategory(idx)" class="btn bg-red-100 dark:bg-red-500/10 text-red-500 !p-1.5 rounded-lg hover:bg-red-500 hover:text-white transition-all text-xs">
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Parceiros Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-star text-yellow-500 dark:text-yellow-400"></i>
          Parceiros (Scroll Infinito)
        </h2>
        <button @click="savePartners" class="btn btn-primary !py-2 !px-6 text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <i class="pi pi-save"></i> Guardar Parceiros
        </button>
      </div>
      <div class="glass-card p-6 border-l-4 border-yellow-500">
          <div class="flex items-center justify-between mb-4 pb-4 border-b border-slate-200 dark:border-white/5">
              <span class="text-sm text-slate-600 dark:text-slate-400">As imagens dos parceiros listados abaixo passarão num carrossel animado na página inicial.</span>
              <button @click="addPartner" class="btn btn-secondary !p-2 text-xs">
                  <i class="pi pi-plus"></i> Adicionar Parceiro
              </button>
          </div>

          <div v-if="partnersSetting.length === 0" class="text-center py-6 text-slate-500">
            Ainda não adicionaste parceiros. Clica no botão acima para adicionar.
          </div>

          <div class="space-y-4">
              <div v-for="(partner, index) in partnersSetting" :key="index" class="flex flex-col md:flex-row gap-4 items-end bg-slate-50 dark:bg-black/20 p-4 rounded-xl border border-slate-200 dark:border-white/5 relative group">
                  
                  <!-- Logo Preview -->
                  <div class="w-24 h-16 bg-white border border-slate-200 dark:border-transparent rounded-lg flex items-center justify-center p-2 flex-shrink-0">
                      <img v-if="partner.image" :src="partner.image" class="w-full h-full object-contain" />
                      <i v-else class="pi pi-image text-slate-300 dark:text-slate-400 text-2xl"></i>
                  </div>

                  <div class="flex-1 w-full">
                      <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Nome da Empresa</label>
                      <InputText v-model="partner.name" class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white" placeholder="MUV Academy..." />
                  </div>
                  
                  <div class="flex-1 w-full relative">
                      <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Logotipo (URL ou Upload)</label>
                      <div class="flex gap-2">
                        <InputText v-model="partner.image" class="input w-full !bg-slate-50 dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white flex-1 cursor-not-allowed" placeholder="Endereço da imagem..." disabled />
                        
                        <label class="btn btn-secondary !py-2 !px-4 cursor-pointer flex items-center justify-center border border-slate-300 dark:border-white/10 text-slate-700 dark:text-white" title="Fazer Upload">
                          <i v-if="uploading" class="pi pi-spin pi-spinner text-xs"></i>
                          <i v-else class="pi pi-upload text-xs"></i>
                          <input type="file" @change="handleFileUpload($event, `partner-${index}`)" class="hidden" accept="image/*" />
                        </label>

                        <button @click="removePartner(index)" class="btn bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 hover:bg-red-500 hover:text-white !p-2 w-10 flex items-center justify-center transition-all" title="Remover registo">
                            <i class="pi pi-trash"></i>
                        </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </section>

    <!-- Banners Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-images text-primary-500 dark:text-primary-400"></i>
          Banners do Carrossel
        </h2>
        <button @click="openNewBanner" class="btn btn-primary !py-2 !px-4 text-sm">
          <i class="pi pi-plus"></i> Novo Banner
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="banner in banners" :key="banner._id" class="glass-card overflow-hidden group">
          <div class="h-32 relative">
            <img :src="banner.image" class="w-full h-full object-cover opacity-60" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            <div class="absolute bottom-2 left-4">
              <span class="text-xs font-bold uppercase tracking-widest text-primary-400">{{ banner.type }}</span>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-slate-900 dark:text-white font-bold mb-2 truncate">{{ banner.title.pt }}</h3>
            <p class="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-2">{{ banner.subtitle.pt }}</p>
            <div class="flex gap-2">
              <button @click="editBanner(banner)" class="btn btn-secondary !p-2 flex-1 text-xs">Editar</button>
              <button @click="confirmDeleteBanner(banner)" class="btn bg-red-100 dark:bg-red-500/10 text-red-500 border border-red-200 dark:border-red-500/20 !p-2 flex-1 text-xs hover:bg-red-500 hover:text-white transition-colors">Eliminar</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Workshops Section -->
    <section class="mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-calendar text-primary-500 dark:text-primary-400"></i>
          Workshops Semanais
        </h2>
        <button @click="openNewWorkshop" class="btn btn-primary !py-2 !px-4 text-sm">
          <i class="pi pi-plus"></i> Novo Workshop
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="workshop in workshops" :key="workshop._id" class="glass-card overflow-hidden group">
          <div class="h-32 relative">
            <img :src="workshop.image" class="w-full h-full object-cover opacity-60" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            <div class="absolute bottom-2 left-4">
              <span class="text-[10px] font-bold uppercase tracking-widest text-primary-400">{{ new Date(workshop.date).toLocaleDateString() }}</span>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-slate-900 dark:text-white font-bold mb-2 truncate">{{ workshop.title.pt }}</h3>
            <p class="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-2">{{ workshop.description.pt }}</p>
            <div class="flex gap-2">
              <button @click="editWorkshop(workshop)" class="btn btn-secondary !p-2 flex-1 text-xs">Editar</button>
              <button @click="confirmDeleteWorkshop(workshop)" class="btn bg-red-100 dark:bg-red-500/10 text-red-500 border border-red-200 dark:border-red-500/20 !p-2 flex-1 text-xs hover:bg-red-500 hover:text-white transition-colors">Eliminar</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section>
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-briefcase text-accent-500 dark:text-accent-400"></i>
          Áreas de Serviço
        </h2>
        <button @click="openNewService" class="btn btn-accent !py-2 !px-4 text-sm">
          <i class="pi pi-plus"></i> Novo Serviço
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="service in services" :key="service._id" class="glass-card p-6">
          <div class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4">
            <i :class="service.icon" class="text-2xl text-accent-500 dark:text-accent-400"></i>
          </div>
          <h3 class="text-slate-900 dark:text-white font-bold mb-2">{{ service.title.pt }}</h3>
          <p class="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-2">{{ service.description.pt }}</p>
          <div class="flex gap-2">
            <button @click="editService(service)" class="btn btn-secondary !p-2 flex-1 text-xs">Editar</button>
            <button @click="confirmDeleteService(service)" class="btn bg-red-100 dark:bg-red-500/10 text-red-500 border border-red-200 dark:border-red-500/20 !p-2 flex-1 text-xs hover:bg-red-500 hover:text-white transition-colors">Eliminar</button>
          </div>
        </div>
      </div>
    </section>

    <!-- YouTube Shorts Section -->
    <section class="mt-16 mb-16">
      <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-youtube text-red-500"></i>
          YouTube Shorts (MUV em Vídeo)
        </h2>
        <div class="flex gap-2">
          <button @click="addYoutubeShort" class="btn btn-secondary !py-2 !px-4 text-sm">
            <i class="pi pi-plus"></i> Adicionar Short
          </button>
          <button @click="saveYoutubeShorts" :disabled="savingShorts" class="btn btn-primary !py-2 !px-6 text-sm disabled:opacity-60">
            <i :class="savingShorts ? 'pi pi-spin pi-spinner' : 'pi pi-save'"></i>
            {{ savingShorts ? 'A guardar...' : 'Guardar Shorts' }}
          </button>
        </div>
      </div>

      <div class="glass-card p-6 border-l-4 border-red-500">
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-6">
          Cole links de YouTube Shorts (ex: <code class="text-xs px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">https://www.youtube.com/shorts/...</code>) e clique em <strong>Guardar Shorts</strong> para atualizar automaticamente a página inicial.
        </p>

        <div v-if="youtubeShortsSetting.length === 0" class="text-center py-8 text-slate-500">
          Nenhum YouTube Short configurado. Clique em "Adicionar Short" para incluir um vídeo.
        </div>

        <div class="space-y-4">
          <div
            v-for="(short, index) in youtubeShortsSetting"
            :key="index"
            class="flex flex-col lg:flex-row gap-4 items-start lg:items-center bg-slate-50 dark:bg-black/20 p-4 rounded-xl border border-slate-200 dark:border-white/5"
          >
            <!-- Live Thumbnail Preview -->
            <div class="w-20 h-32 rounded-lg overflow-hidden bg-slate-900 flex items-center justify-center shrink-0 border border-black/10 dark:border-white/10">
              <img
                v-if="getYouTubeThumbnailUrl(short.url)"
                :src="getYouTubeThumbnailUrl(short.url)"
                :alt="short.title || 'Preview Short'"
                class="w-full h-full object-cover"
              />
              <i v-else class="pi pi-youtube text-2xl text-red-500/60"></i>
            </div>

            <div class="flex-1 w-full grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Link do YouTube Short *
                  <span
                    v-if="short.url"
                    class="ml-2 text-[10px] font-semibold"
                    :class="extractYouTubeId(short.url) ? 'text-emerald-500' : 'text-red-500'"
                  >
                    {{ extractYouTubeId(short.url) ? 'Link válido' : 'Link inválido' }}
                  </span>
                </label>
                <InputText
                  v-model="short.url"
                  class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white"
                  placeholder="https://www.youtube.com/shorts/..."
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Título do Vídeo (Opcional)</label>
                <InputText
                  v-model="short.title"
                  class="input w-full !bg-white dark:!bg-slate-900 border-slate-300 dark:border-white/10 !text-sm text-slate-900 dark:text-white"
                  placeholder="Ex: Instalação Solar MUV"
                />
              </div>
            </div>

            <div class="flex items-center gap-2 shrink-0 self-end lg:self-center">
              <label class="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <input type="checkbox" v-model="short.active" class="accent-blue-600" />
                <span>{{ short.active ? 'Visível' : 'Oculto' }}</span>
              </label>
              <button
                @click="moveYoutubeShort(index, -1)"
                :disabled="index === 0"
                class="btn btn-secondary !p-2 text-xs disabled:opacity-30"
                title="Mover para cima"
              >
                <i class="pi pi-arrow-up"></i>
              </button>
              <button
                @click="moveYoutubeShort(index, 1)"
                :disabled="index === youtubeShortsSetting.length - 1"
                class="btn btn-secondary !p-2 text-xs disabled:opacity-30"
                title="Mover para baixo"
              >
                <i class="pi pi-arrow-down"></i>
              </button>
              <button
                @click="removeYoutubeShort(index)"
                class="btn bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 hover:bg-red-500 hover:text-white !p-2"
                title="Remover Short"
              >
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Galeria do Campo Section -->
    <section class="mt-16 mb-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-camera text-emerald-500 dark:text-emerald-400"></i>
          Galeria do Campo (Fotos Reais)
        </h2>
        <button @click="openNewGalleryPhoto" class="btn btn-primary !py-2 !px-4 text-sm">
          <i class="pi pi-plus"></i> Adicionar Foto
        </button>
      </div>

      <div class="glass-card p-4 mb-6 border-l-4 border-emerald-500">
        <p class="text-sm text-slate-600 dark:text-slate-400">
          <i class="pi pi-info-circle mr-2 text-emerald-500"></i>
          As fotos publicadas aqui aparecerão na página inicial do site na secção <strong>"Galeria do Campo"</strong>. 
          Partilhe imagens autênticas dos vossos projetos, instalações e equipa no terreno.
        </p>
      </div>

      <div v-if="galleryPhotos.length === 0" class="glass-card p-12 text-center">
        <i class="pi pi-camera text-5xl text-slate-300 dark:text-slate-600 mb-4 block"></i>
        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">Nenhuma foto ainda</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-6">Adiciona a primeira foto do campo para aparecer no site.</p>
        <button @click="openNewGalleryPhoto" class="btn btn-primary !py-2 !px-6 text-sm">
          <i class="pi pi-plus"></i> Adicionar Primeira Foto
        </button>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div v-for="photo in galleryPhotos" :key="photo._id" class="glass-card overflow-hidden group relative">
          <!-- Publish status badge -->
          <div class="absolute top-2 left-2 z-10">
            <span :class="photo.isPublished ? 'bg-emerald-500/90 text-white' : 'bg-slate-500/90 text-white'" class="text-[9px] font-bold uppercase px-2 py-1 rounded-full backdrop-blur-sm">
              {{ photo.isPublished ? 'Publicada' : 'Oculta' }}
            </span>
          </div>
          <!-- Category badge -->
          <div v-if="photo.category" class="absolute top-2 right-2 z-10">
            <span class="text-[9px] font-bold uppercase px-2 py-1 rounded-full backdrop-blur-sm bg-black/50 text-white">
              {{ { campo: 'Campo', instalacao: 'Instalação', equipa: 'Equipa', formacao: 'Formação', evento: 'Evento', outro: 'Outro' }[photo.category] }}
            </span>
          </div>
          <!-- Image -->
          <div class="h-40 relative overflow-hidden bg-slate-100 dark:bg-black/30">
            <img :src="photo.image" :alt="photo.title" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" />
            <!-- Hover actions -->
            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
              <button @click="editGalleryPhoto(photo)" class="btn btn-secondary !p-2 rounded-full" title="Editar">
                <i class="pi pi-pencil"></i>
              </button>
              <button @click="confirmDeleteGalleryPhoto(photo._id)" class="btn bg-red-500 text-white border-none !p-2 rounded-full" title="Eliminar">
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </div>
          <!-- Info -->
          <div class="p-3">
            <h3 class="font-bold text-slate-900 dark:text-white text-sm truncate">{{ photo.title || 'Sem título' }}</h3>
            <p v-if="photo.location" class="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
              <i class="pi pi-map-marker text-[8px]"></i> {{ photo.location }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sistemas Criados pela MUV Section -->
    <section class="mt-16 mb-16">
      <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-desktop text-blue-500"></i>
          Sistemas & Plataformas Criadas pela MUV
        </h2>
        <div class="flex gap-2">
          <button @click="addMuvSystem" class="btn btn-secondary !py-2 !px-4 text-sm">
            <i class="pi pi-plus"></i> Adicionar Sistema
          </button>
          <button @click="saveMuvSystems" class="btn btn-primary !py-2 !px-6 text-sm">
            <i class="pi pi-save"></i> Guardar Sistemas
          </button>
        </div>
      </div>

      <div class="glass-card p-6 border-l-4 border-blue-500">
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-6">
          Estes sistemas aparecem na página inicial (secção <strong>"Sistemas & Plataformas Criadas pela MUV"</strong>) e no <strong>Portfólio</strong>. Pode adicionar novos sistemas, atualizar links ou fazer upload da imagem sem mexer no código.
        </p>

        <div class="space-y-4">
          <div
            v-for="(sys, index) in muvSystemsSetting"
            :key="index"
            class="bg-slate-50 dark:bg-black/20 p-5 rounded-xl border border-slate-200 dark:border-white/5 space-y-4"
          >
            <div class="flex flex-col lg:flex-row gap-4 items-start">
              <!-- Image Preview & Upload -->
              <div class="w-full lg:w-44 shrink-0 space-y-2">
                <div class="h-28 rounded-lg overflow-hidden bg-slate-900 border border-black/10 dark:border-white/10 flex items-center justify-center">
                  <img v-if="sys.image" :src="sys.image" :alt="sys.title" class="w-full h-full object-cover" />
                  <i v-else class="pi pi-globe text-2xl text-slate-500"></i>
                </div>
                <label class="btn btn-secondary !py-1.5 !px-3 text-xs w-full cursor-pointer flex items-center justify-center gap-1.5">
                  <i class="pi pi-upload text-[11px]"></i>
                  <span>Carregar Imagem</span>
                  <input type="file" @change="handleFileUpload($event, `system-${index}`)" class="hidden" accept="image/*" />
                </label>
              </div>

              <!-- Fields -->
              <div class="flex-1 w-full grid sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Nome do Sistema *</label>
                  <InputText v-model="sys.title" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="Ex: SIGDREN – Sistema de Gestão de Drenagem" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Subtítulo / Slogan</label>
                  <InputText v-model="sys.subtitle" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="Ex: Gestão de Drenagem com Precisão" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Link da Plataforma *</label>
                  <InputText v-model="sys.link" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="https://..." />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Categoria</label>
                  <InputText v-model="sys.category" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="Ex: GIS & Infraestruturas" />
                </div>
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Descrição</label>
                  <Textarea v-model="sys.description" rows="2" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="Descrição clara do sistema..." />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Tags (separadas por vírgula)</label>
                  <InputText v-model="sys.tagsText" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="GIS, IoT, AI" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">URL da Imagem (ou use o botão Carregar)</label>
                  <InputText v-model="sys.image" class="input w-full !bg-white dark:!bg-slate-900 !text-sm" placeholder="https://..." />
                </div>
              </div>

              <!-- Controls -->
              <div class="flex lg:flex-col items-center gap-2 shrink-0 self-end lg:self-start">
                <label class="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <input type="checkbox" v-model="sys.active" class="accent-blue-600" />
                  <span>{{ sys.active ? 'Visível' : 'Oculto' }}</span>
                </label>
                <div class="flex gap-1.5">
                  <button
                    @click="moveMuvSystem(index, -1)"
                    :disabled="index === 0"
                    class="btn btn-secondary !p-2 text-xs disabled:opacity-30"
                    title="Mover para cima"
                  >
                    <i class="pi pi-arrow-up"></i>
                  </button>
                  <button
                    @click="moveMuvSystem(index, 1)"
                    :disabled="index === muvSystemsSetting.length - 1"
                    class="btn btn-secondary !p-2 text-xs disabled:opacity-30"
                    title="Mover para baixo"
                  >
                    <i class="pi pi-arrow-down"></i>
                  </button>
                  <button
                    @click="removeMuvSystem(index)"
                    class="btn bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/20 hover:bg-red-500 hover:text-white !p-2"
                    title="Remover Sistema"
                  >
                    <i class="pi pi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gestão Completa de Conteúdo (Equipa, Parceiros, MUV GROUP & Trabalhos) -->
    <AdminCmsManager />

    <!-- Portfolio Section -->
    <section class="mt-16">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="pi pi-briefcase text-primary-500 dark:text-primary-400"></i>
          Portfólio & Cases
        </h2>
        <button @click="openNewProject" class="btn btn-primary !py-2 !px-4 text-sm">
          <i class="pi pi-plus"></i> Novo Projeto
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="project in projects" :key="project._id" class="glass-card overflow-hidden group">
          <div class="h-40 relative">
            <img :src="project.images?.[0] || project.image" class="w-full h-full object-cover opacity-80" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            <div class="absolute top-2 right-2">
              <span class="text-[10px] bg-primary-500/80 text-white px-2 py-1 rounded-full uppercase font-bold">{{ project.category }}</span>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-slate-900 dark:text-white font-bold mb-2 truncate">{{ project.title }}</h3>
            <p class="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">{{ project.description }}</p>
            <div class="flex flex-wrap gap-1 mb-6">
              <span v-for="tag in project.tags" :key="tag" class="text-[10px] bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded">
                {{ tag }}
              </span>
            </div>
            <div class="flex gap-2">
              <button @click="editProject(project)" class="btn btn-secondary !p-2 flex-1 text-xs">Editar</button>
              <button @click="confirmDeleteProject(project)" class="btn bg-red-100 dark:bg-red-500/10 text-red-500 border border-red-200 dark:border-red-500/20 !p-2 flex-1 text-xs hover:bg-red-500 hover:text-white transition-colors">Eliminar</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Banner Dialog -->
    <Dialog v-model:visible="showBannerDialog" :header="editingItem ? 'Editar Banner' : 'Novo Banner'" modal class="p-fluid w-full max-w-2xl bg-surface-dark text-white">
      <div class="grid gap-6 py-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título (PT)</label>
            <InputText v-model="bannerForm.title.pt" class="input" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título (EN)</label>
            <InputText v-model="bannerForm.title.en" class="input" />
          </div>
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-2">Subtítulo (PT)</label>
          <Textarea v-model="bannerForm.subtitle.pt" rows="2" class="input w-full" />
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Imagem do Banner</label>
            <div class="flex gap-2">
               <InputText v-model="bannerForm.image" class="input flex-1" placeholder="/images/hero-premium.png" disabled />
               <label class="btn btn-secondary !py-2 !px-4 cursor-pointer flex items-center gap-2">
                  <i v-if="uploading" class="pi pi-spin pi-spinner"></i>
                  <i v-else class="pi pi-upload"></i>
                  <span>Alterar</span>
                  <input type="file" @change="handleFileUpload($event, 'banner')" class="hidden" accept="image/*" />
               </label>
            </div>
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Link do CTA</label>
            <InputText v-model="bannerForm.ctaLink" class="input" />
          </div>
        </div>
      </div>
      <template #footer>
        <button @click="showBannerDialog = false" class="btn btn-secondary !py-2 !px-4">Cancelar</button>
        <button @click="saveBanner" class="btn btn-primary !py-2 !px-4">Guardar</button>
      </template>
    </Dialog>

    <!-- Service Dialog -->
    <Dialog v-model:visible="showServiceDialog" :header="editingItem ? 'Editar Serviço' : 'Novo Serviço'" modal class="p-fluid w-full max-w-2xl bg-surface-dark text-white">
      <div class="grid gap-6 py-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título (PT)</label>
            <InputText v-model="serviceForm.title.pt" class="input" @input="!editingItem && (serviceForm.slug = serviceForm.title.pt.toLowerCase().replace(/ /g, '-'))" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título (EN)</label>
            <InputText v-model="serviceForm.title.en" class="input" />
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Descrição (PT)</label>
            <Textarea v-model="serviceForm.description.pt" rows="3" class="input w-full" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Descrição (EN)</label>
            <Textarea v-model="serviceForm.description.en" rows="3" class="input w-full" />
          </div>
        </div>
        <div class="grid sm:grid-cols-3 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Slug Único</label>
            <InputText v-model="serviceForm.slug" class="input" placeholder="ex: consultoria-solar" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Ícone (PrimeIcons)</label>
            <InputText v-model="serviceForm.icon" class="input" placeholder="pi pi-briefcase" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Categoria</label>
            <Dropdown v-model="serviceForm.category" :options="['consultoria', 'energia', 'engenharia', 'tecnologia', 'outros']" class="input" />
          </div>
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-2">Imagem do Serviço (Upload ou URL)</label>
          <div class="flex gap-2 items-center">
            <InputText v-model="serviceForm.image" class="input flex-1" placeholder="/images/courses/pvsyst.jpg ou https://..." />
            <label class="btn btn-secondary !py-2 !px-4 cursor-pointer flex items-center gap-2">
              <i v-if="uploading" class="pi pi-spin pi-spinner"></i>
              <i v-else class="pi pi-upload"></i>
              <span>Carregar</span>
              <input type="file" @change="handleFileUpload($event, 'service')" class="hidden" accept="image/*" />
            </label>
          </div>
        </div>
      </div>
      <template #footer>
        <button @click="showServiceDialog = false" class="btn btn-secondary !py-2 !px-4">Cancelar</button>
        <button @click="saveService" class="btn btn-accent !py-2 !px-4">Guardar</button>
      </template>
    </Dialog>
    <!-- Workshop Dialog -->
    <Dialog v-model:visible="showWorkshopDialog" :header="editingItem ? 'Editar Workshop' : 'Novo Workshop'" modal class="p-fluid w-full max-w-2xl bg-surface-dark text-white">
      <div class="grid gap-6 py-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título (PT)</label>
            <InputText v-model="workshopForm.title.pt" class="input" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título (EN)</label>
            <InputText v-model="workshopForm.title.en" class="input" />
          </div>
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-2">Descrição (PT)</label>
          <Textarea v-model="workshopForm.description.pt" rows="3" class="input w-full" />
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Data do Evento</label>
            <InputText v-model="workshopForm.date" type="datetime-local" class="input" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Localização (PT)</label>
            <InputText v-model="workshopForm.location.pt" class="input" />
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Imagem do Workshop</label>
            <div class="flex gap-2">
               <InputText v-model="workshopForm.image" class="input flex-1" placeholder="Selecione imagem..." disabled />
               <label class="btn btn-secondary !py-2 !px-4 cursor-pointer flex items-center gap-2">
                  <i v-if="uploading" class="pi pi-spin pi-spinner"></i>
                  <i v-else class="pi pi-upload"></i>
                  <span>Alterar</span>
                  <input type="file" @change="handleFileUpload($event, 'workshop')" class="hidden" accept="image/*" />
               </label>
            </div>
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Link de Inscrição</label>
            <InputText v-model="workshopForm.link" class="input" />
          </div>
        </div>
      </div>
      <template #footer>
        <button @click="showWorkshopDialog = false" class="btn btn-secondary !py-2 !px-4">Cancelar</button>
        <button @click="saveWorkshop" class="btn btn-primary !py-2 !px-4">Guardar</button>
      </template>
    </Dialog>

    <!-- Project Dialog -->
    <Dialog v-model:visible="showProjectDialog" :header="editingItem ? 'Editar Projeto' : 'Novo Projeto'" modal class="p-fluid w-full max-w-2xl bg-surface-dark text-white">
      <div class="grid gap-6 py-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título do Projeto</label>
            <InputText v-model="projectForm.title" class="input" placeholder="Ex: OtakuZoneFlix" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Categoria</label>
            <Dropdown v-model="projectForm.category" :options="projectCategoriesSetting" optionLabel="label" optionValue="id" class="input" />
          </div>
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-2">Descrição</label>
          <Textarea v-model="projectForm.description" rows="3" class="input w-full" placeholder="Descrição curta do projeto..." />
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-4">Galeria de Imagens do Projeto ({{ projectForm.images?.length || 0 }})</label>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
            <div 
              v-for="(img, idx) in projectForm.images" 
              :key="idx" 
              class="relative aspect-video rounded-xl overflow-hidden group border border-white/10 shadow-lg"
            >
              <img :src="img" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <button @click="removeProjectImage(idx)" class="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <i class="pi pi-times"></i>
                </button>
              </div>
            </div>
            
            <!-- Upload Trigger -->
            <label class="aspect-video rounded-xl border-2 border-dashed border-white/10 hover:border-primary-500/50 hover:bg-white/5 transition-all flex flex-col items-center justify-center cursor-pointer group">
              <i class="pi pi-plus text-2xl text-slate-500 group-hover:text-primary-500 group-hover:scale-110 transition-all"></i>
              <span class="text-[10px] uppercase font-bold text-slate-500 mt-2">Adicionar</span>
              <input type="file" @change="handleFileUpload($event, 'project')" class="hidden" accept="image/*" />
            </label>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Link do Projeto</label>
            <InputText v-model="projectForm.link" class="input" placeholder="#" />
          </div>
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-2">Tags (Separadas por vírgula)</label>
          <InputText v-model="projectForm.tags" class="input" placeholder="Vue 3, Node.js, MongoDB" />
        </div>
      </div>
      <template #footer>
        <button @click="showProjectDialog = false" class="btn btn-secondary !py-2 !px-4">Cancelar</button>
        <button @click="saveProject" class="btn btn-primary !py-2 !px-4">Guardar Projeto</button>
      </template>
    </Dialog>
    <!-- Product Dialog -->
    <Dialog v-model:visible="productDialog" :header="editingProduct ? 'Editar Produto' : 'Novo Produto'" modal class="p-fluid w-full max-w-2xl bg-surface-dark text-white">
      <div class="grid gap-6 py-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Nome do Produto</label>
            <InputText v-model="productForm.name" class="input" placeholder="Ex: Painel Solar 300W" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Preço (0 = Sob Consulta)</label>
            <InputText v-model.number="productForm.price" type="number" class="input" placeholder="0.00" />
          </div>
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-2">Descrição</label>
          <Textarea v-model="productForm.description" rows="3" class="input w-full" placeholder="Descrição comercial do produto..." />
        </div>
        <div class="field">
          <label class="block text-sm font-bold mb-4">Galeria de Imagens ({{ productForm.images?.length || 0 }})</label>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
            <div 
              v-for="(img, idx) in productForm.images" 
              :key="idx" 
              class="relative aspect-square rounded-xl overflow-hidden group border border-white/10"
            >
              <img :src="img" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <button @click="removeProductImage(idx)" class="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <i class="pi pi-times"></i>
                </button>
              </div>
            </div>
            
            <!-- Upload Trigger -->
            <label class="aspect-square rounded-xl border-2 border-dashed border-white/10 hover:border-primary-500/50 hover:bg-white/5 transition-all flex flex-col items-center justify-center cursor-pointer group">
              <i class="pi pi-plus text-2xl text-slate-500 group-hover:text-primary-500 group-hover:scale-110 transition-all"></i>
              <span class="text-[10px] uppercase font-bold text-slate-500 mt-2">Adicionar</span>
              <input type="file" @change="handleFileUpload($event, 'product')" class="hidden" accept="image/*" />
            </label>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Categoria</label>
            <Dropdown v-model="productForm.category" :options="productCategoriesSetting" optionLabel="label" optionValue="id" class="input" />
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Stock</label>
            <InputText v-model.number="productForm.stock" type="number" class="input" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Ordem de Exibição</label>
            <InputText v-model.number="productForm.order" type="number" class="input" />
          </div>
        </div>
      </div>
      <template #footer>
        <button @click="productDialog = false" class="btn btn-secondary !py-2 !px-4">Cancelar</button>
        <button @click="saveProduct" class="btn btn-primary !py-2 !px-4">Guardar Produto</button>
      </template>
    </Dialog>

    <!-- Gallery Photo Dialog -->
    <Dialog v-model:visible="showGalleryDialog" :header="editingGalleryPhoto ? 'Editar Foto do Campo' : 'Adicionar Foto à Galeria'" modal class="p-fluid w-full max-w-2xl bg-surface-dark text-white">
      <div class="grid gap-6 py-4">
        <!-- Title & Category -->
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Título da Foto</label>
            <InputText v-model="galleryForm.title" class="input" placeholder="Ex: Instalação de Painéis Fotovoltaicos" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Categoria</label>
            <Dropdown 
              v-model="galleryForm.category" 
              :options="[
                { id: 'campo', label: 'Trabalho de Campo' },
                { id: 'instalacao', label: 'Instalação' },
                { id: 'equipa', label: 'Equipa' },
                { id: 'formacao', label: 'Formação' },
                { id: 'evento', label: 'Evento / Workshop' },
                { id: 'outro', label: 'Outros' }
              ]" 
              optionLabel="label" 
              optionValue="id" 
              class="input" 
            />
          </div>
        </div>

        <!-- Description -->
        <div class="field">
          <label class="block text-sm font-bold mb-2">Descrição / Legenda</label>
          <Textarea v-model="galleryForm.description" rows="3" class="input w-full" placeholder="Descrição ou notas sobre o trabalho..." />
        </div>

        <!-- Image Upload and Preview -->
        <div class="field">
          <label class="block text-sm font-bold mb-2">Imagem da Foto (Fazer Upload)</label>
          <div class="flex flex-col sm:flex-row gap-4 items-center">
            <!-- Preview Box -->
            <div class="w-48 h-32 rounded-xl border border-white/10 overflow-hidden bg-slate-900 flex items-center justify-center flex-shrink-0">
              <img v-if="galleryForm.image" :src="galleryForm.image" class="w-full h-full object-cover" />
              <div v-else class="text-center p-4 text-slate-500">
                <i class="pi pi-camera text-2xl mb-1 block"></i>
                <span class="text-[10px] uppercase font-bold">Sem imagem</span>
              </div>
            </div>
            <!-- Upload Trigger -->
            <div class="flex-1 w-full">
              <label class="btn btn-secondary !py-3 !px-6 cursor-pointer flex items-center justify-center gap-3 border border-white/10 w-full text-center">
                <i v-if="uploading" class="pi pi-spin pi-spinner"></i>
                <i v-else class="pi pi-upload"></i>
                <span>{{ galleryForm.image ? 'Substituir Imagem' : 'Carregar Imagem' }}</span>
                <input type="file" @change="handleFileUpload($event, 'gallery')" class="hidden" accept="image/*" />
              </label>
              <p class="text-[10px] text-slate-500 mt-2 text-center sm:text-left">Formatos aceites: JPG, PNG, WEBP. Tamanho máx: 10MB</p>
            </div>
          </div>
        </div>

        <!-- Location, Order & Status -->
        <div class="grid sm:grid-cols-3 gap-4">
          <div class="field">
            <label class="block text-sm font-bold mb-2">Localização (Cidade/Província)</label>
            <InputText v-model="galleryForm.location" class="input" placeholder="Ex: Matola, Maputo" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Ordem de Exibição</label>
            <InputText v-model.number="galleryForm.order" type="number" class="input" placeholder="0" />
          </div>
          <div class="field">
            <label class="block text-sm font-bold mb-2">Estado de Publicação</label>
            <label class="flex items-center gap-3 cursor-pointer p-2 rounded-xl bg-slate-900/40 border border-white/5 hover:bg-slate-900/60 transition-colors h-[42px] mt-0">
              <div class="relative">
                <input type="checkbox" v-model="galleryForm.isPublished" class="sr-only peer">
                <div class="w-11 h-6 bg-slate-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
              </div>
              <span class="text-xs font-bold text-white whitespace-nowrap">{{ galleryForm.isPublished ? 'Publicar' : 'Ocultar' }}</span>
            </label>
          </div>
        </div>
      </div>
      <template #footer>
        <button @click="showGalleryDialog = false" class="btn btn-secondary !py-2 !px-4">Cancelar</button>
        <button @click="saveGalleryPhoto" class="btn btn-primary !py-2 !px-4">Guardar Registo</button>
      </template>
    </Dialog>

    <Toast />
    <ConfirmDialog />

    <!-- Upload Progress Overlay -->
    <transition name="fade">
      <div v-if="uploading" class="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
        <div class="glass-card max-w-sm w-full p-8 text-center animate-scale-in">
          <i class="pi pi-cloud-upload text-4xl text-primary-500 mb-4 animate-bounce"></i>
          <h3 class="text-xl font-bold text-white mb-2">A carregar imagem...</h3>
          <p class="text-slate-400 text-sm mb-6">Por favor aguarde enquanto processamos o ficheiro.</p>
          
          <div class="w-full bg-white/5 rounded-full h-3 mb-2 overflow-hidden border border-white/5">
            <div 
              class="bg-gradient-to-r from-primary-500 to-accent-500 h-full transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
              :style="{ width: uploadProgress + '%' }"
            ></div>
          </div>
          <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <span>Progresso</span>
            <span>{{ uploadProgress }}%</span>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
