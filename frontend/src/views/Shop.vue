<script setup>
import { ref, computed, onMounted } from 'vue'
import { contentService } from '@/services/content.service'
import Dialog from 'primevue/dialog'

const products = ref([])
const loading = ref(true)
const activeCategory = ref('all')
const showDetailDialog = ref(false)
const selectedProduct = ref(null)
const quantity = ref(1)
const activeThumbIndex = ref(0)

const categories = ref([
  { id: 'all', label: 'Todos' }
])

const fetchData = async () => {
  try {
    loading.value = true
    const [prodRes, catRes] = await Promise.all([
      contentService.getProducts(),
      contentService.getSetting('product_categories')
    ])

    if (prodRes.data.success) {
      products.value = prodRes.data.data.products.filter(
        p => !/drop.?ship/i.test(`${p.category || ''} ${p.name || ''} ${p.description || ''}`)
      )
    }

    if (catRes.data.success && catRes.data.data.setting) {
      categories.value = [
        { id: 'all', label: 'Todos' },
        ...catRes.data.data.setting.value.filter(
          c => !/drop.?ship/i.test(`${c.id || ''} ${c.label || ''}`)
        )
      ]
    } else {
      categories.value = [
        { id: 'all', label: 'Todos' },
        { id: 'solar', label: 'Solar' },
        { id: 'lighting', label: 'Iluminação' },
        { id: 'accessories', label: 'Acessórios' }
      ]
    }
  } catch (error) {
    console.error('Erro ao buscar dados:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})

const filteredProducts = computed(() => {
  const list = activeCategory.value === 'all'
    ? products.value
    : products.value.filter(p => p.category === activeCategory.value)
  return list.slice(0, 6)
})

const formatPrice = (price) => {
  if (!price || price === 0) return 'Sob Consulta'
  return new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(price)
}

const totalPrice = computed(() => {
  if (!selectedProduct.value) return 0
  if (!selectedProduct.value.price || selectedProduct.value.price === 0) return null
  return selectedProduct.value.price * quantity.value
})

const openProductDetails = (product) => {
  selectedProduct.value = product
  quantity.value = 1
  activeThumbIndex.value = 0
  showDetailDialog.value = true
}

const buyViaWhatsApp = async (product, qty = 1) => {
  try {
    await contentService.trackProductClick(product._id)
  } catch (err) {
    console.error('Falha ao registar clique:', err)
  }

  const priceDisplay = (!product.price || product.price === 0) ? 'Sob Consulta' : formatPrice(product.price)
  const totalDisplay = (!product.price || product.price === 0) ? 'Sob Consulta' : formatPrice(product.price * qty)

  const message = encodeURIComponent(`Olá MUV! Gostaria de consultar/adquirir o produto: ${product.name}\nQuantidade: ${qty}\nPreço: ${priceDisplay}\nTotal: ${totalDisplay}`)
  window.open(`https://wa.me/258834802943?text=${message}`, '_blank')
}
</script>

<template>
  <div class="pb-20 animate-fade-in relative min-h-screen bg-white dark:bg-[#0a0a0c]">
    <!-- Architectural Hero Section -->
    <section class="bg-[#f4f4f4] dark:bg-[#141416] border-b border-black/[0.06] dark:border-white/10 py-14 mb-10 text-center">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <p class="text-xs font-semibold uppercase tracking-widest text-[#5c5e62] dark:text-zinc-400 mb-2">
          Loja MUV
        </p>
        <h1 class="text-3xl md:text-5xl font-display font-semibold mb-3 text-[#171a20] dark:text-white tracking-tight">
          Equipamentos de Engenharia & Energia
        </h1>
        <p class="text-sm md:text-base text-[#5c5e62] dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Soluções profissionais em energia solar e iluminação para a sua casa ou empresa, com garantia e suporte técnico MUV.
        </p>
      </div>
    </section>

    <!-- Categories Filter -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-10">
      <div class="flex flex-wrap justify-center gap-2.5">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="activeCategory = cat.id"
          class="px-5 py-2 rounded-[4px] text-xs sm:text-sm font-medium transition-colors border"
          :class="[
            activeCategory === cat.id
              ? 'bg-[#171a20] dark:bg-white text-white dark:text-[#171a20] border-transparent'
              : 'bg-[#f4f4f4] dark:bg-white/5 text-[#393c41] dark:text-zinc-300 border-black/[0.08] dark:border-white/10 hover:bg-black/5'
          ]"
        >
          {{ cat.label }}
        </button>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="i in 4" :key="i" class="animate-pulse bg-[#f4f4f4] dark:bg-[#141416] rounded-xl h-80"></div>
      </div>

      <transition-group
        v-else
        name="list"
        tag="div"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="product in filteredProducts"
          :key="product._id"
          @click="openProductDetails(product)"
          class="group bg-[#f4f4f4] dark:bg-[#141416] rounded-xl border border-black/[0.05] dark:border-white/10 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
        >
          <!-- Product Image -->
          <div class="relative aspect-square overflow-hidden bg-white dark:bg-black/20">
            <img
              :src="product.images?.[0] || 'https://images.unsplash.com/photo-1509391366360-fe19a78e729b?auto=format&fit=crop&w=800&q=80'"
              :alt="product.name"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute top-3.5 left-3.5">
              <span class="px-2.5 py-1 bg-white/95 dark:bg-black/80 text-[10px] font-semibold uppercase tracking-wider rounded-[4px] text-[#171a20] dark:text-white">
                {{ categories.find(c => c.id === product.category)?.label || 'Produto' }}
              </span>
            </div>
          </div>

          <!-- Product Details -->
          <div class="p-5 flex flex-col flex-grow text-left">
            <h3 class="text-base font-semibold text-[#171a20] dark:text-white mb-1.5 line-clamp-1">
              {{ product.name }}
            </h3>
            <p class="text-xs text-[#5c5e62] dark:text-zinc-400 mb-5 line-clamp-2 leading-relaxed">
              {{ product.description }}
            </p>

            <div class="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-black/[0.06] dark:border-white/10">
              <div class="flex flex-col">
                <span class="text-[10px] text-[#5c5e62] dark:text-zinc-400 uppercase font-medium">A partir de</span>
                <span class="text-base font-display font-semibold text-[#171a20] dark:text-white">{{ formatPrice(product.price) }}</span>
              </div>
              <span class="px-4 py-1.5 rounded-[4px] bg-[#3e6ae1] text-white text-xs font-medium group-hover:bg-[#3457b1] transition-colors">
                Ver
              </span>
            </div>
          </div>
        </div>
      </transition-group>

      <!-- Empty State -->
      <div v-if="!loading && filteredProducts.length === 0" class="py-20 text-center">
        <i class="pi pi-search text-4xl text-[#5c5e62] mb-4"></i>
        <h3 class="text-lg font-semibold text-[#171a20] dark:text-white mb-1">Nenhum produto encontrado</h3>
        <p class="text-sm text-[#5c5e62] dark:text-zinc-400">Tente selecionar outra categoria ou volte mais tarde.</p>
      </div>
    </section>

    <!-- Support Banner -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-20">
      <div class="bg-[#171a20] rounded-xl p-10 md:p-14 text-center text-white">
        <h2 class="text-2xl md:text-4xl font-display font-semibold text-white mb-3">Precisa de ajuda na escolha?</h2>
        <p class="text-white/75 text-sm sm:text-base mb-7 max-w-xl mx-auto">
          Nossa equipe técnica está pronta para dimensionar a solução ideal para o seu projeto de energia ou iluminação.
        </p>
        <a
          href="https://wa.me/258834802943"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2.5 px-7 py-2.5 bg-[#3e6ae1] hover:bg-[#3457b1] text-white rounded-[4px] text-sm font-medium transition-colors"
        >
          <i class="pi pi-whatsapp"></i> Falar com um Consultor
        </a>
      </div>
    </section>

    <!-- Product Detail Dialog -->
    <Dialog
      v-model:visible="showDetailDialog"
      modal
      dismissableMask
      :header="selectedProduct?.name"
      class="w-full max-w-5xl bg-white dark:bg-[#141416] overflow-hidden p-0"
      contentClass="!p-0 overflow-hidden"
    >
      <div v-if="selectedProduct" class="grid grid-cols-1 lg:grid-cols-2">
        <!-- Left: Image Gallery -->
        <div class="p-6 lg:p-10 bg-[#f4f4f4] dark:bg-black/20">
          <div class="aspect-square rounded-xl overflow-hidden mb-6 shadow-sm relative">
            <transition name="fade" mode="out-in">
              <img
                :key="activeThumbIndex"
                :src="selectedProduct.images?.[activeThumbIndex] || selectedProduct.images?.[0]"
                class="w-full h-full object-cover"
              />
            </transition>
          </div>
          <div class="flex flex-wrap gap-3 justify-center">
            <button
              v-for="(img, idx) in selectedProduct.images"
              :key="idx"
              @click="activeThumbIndex = idx"
              class="w-16 h-16 rounded-[4px] overflow-hidden border-2 transition-all"
              :class="activeThumbIndex === idx ? 'border-[#3e6ae1]' : 'border-transparent opacity-60 hover:opacity-100'"
            >
              <img :src="img" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <!-- Right: Content & Purchase -->
        <div class="p-8 lg:p-12 flex flex-col bg-white dark:bg-[#141416]">
          <div class="mb-8">
            <span class="px-2.5 py-1 bg-[#3e6ae1]/10 text-[#3e6ae1] text-[10px] font-semibold uppercase tracking-wider rounded-[4px] mb-4 inline-block">
              {{ categories.find(c => c.id === selectedProduct.category)?.label }}
            </span>
            <h2 class="text-2xl sm:text-3xl font-display font-semibold text-[#171a20] dark:text-white mb-4">
              {{ selectedProduct.name }}
            </h2>
            <p class="text-[#5c5e62] dark:text-zinc-400 text-sm leading-relaxed">
              {{ selectedProduct.description }}
            </p>
          </div>

          <div class="space-y-6 mt-auto">
            <div class="p-6 rounded-xl bg-[#f4f4f4] dark:bg-white/5 border border-black/[0.06] dark:border-white/10">
              <div class="flex items-center justify-between mb-5">
                <div>
                  <span class="text-[11px] text-[#5c5e62] dark:text-zinc-400 uppercase font-medium block mb-1">Preço Unitário</span>
                  <span class="text-xl font-display font-semibold text-[#171a20] dark:text-white">{{ formatPrice(selectedProduct.price) }}</span>
                </div>
                <div class="flex items-center gap-3">
                  <button @click="quantity > 1 && quantity--" class="w-9 h-9 rounded-[4px] bg-white dark:bg-white/10 border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-black/5">
                    <i class="pi pi-minus text-xs"></i>
                  </button>
                  <span class="text-base font-semibold w-6 text-center text-[#171a20] dark:text-white">{{ quantity }}</span>
                  <button @click="quantity++" class="w-9 h-9 rounded-[4px] bg-white dark:bg-white/10 border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-black/5">
                    <i class="pi pi-plus text-xs"></i>
                  </button>
                </div>
              </div>

              <div class="pt-4 border-t border-black/[0.06] dark:border-white/10 flex items-center justify-between">
                <span class="text-xs font-semibold text-[#5c5e62] dark:text-zinc-400">Total Estimado</span>
                <span class="text-2xl font-display font-semibold text-[#3e6ae1]">{{ formatPrice(totalPrice) }}</span>
              </div>
            </div>

            <button
              @click="buyViaWhatsApp(selectedProduct, quantity)"
              class="w-full py-3.5 rounded-[4px] bg-[#3e6ae1] hover:bg-[#3457b1] text-white font-medium text-sm flex items-center justify-center gap-2.5 transition-colors"
            >
              <i class="pi pi-whatsapp text-lg"></i>
              Comprar via WhatsApp
            </button>
            <p class="text-center text-[10px] text-[#5c5e62] dark:text-zinc-400 uppercase font-semibold tracking-wider">
              Entrega em todo o país • Pagamento Seguro • Garantia MUV
            </p>
          </div>
        </div>
      </div>
    </Dialog>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
