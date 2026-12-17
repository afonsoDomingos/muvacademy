<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()

const containerRef = ref(null)
const inputRef = ref(null)

const query = ref('')
const selectedScope = ref('all')
const showPlusMenu = ref(false)
const showScopeMenu = ref(false)
const showAtMenu = ref(false)
const panelOpen = ref(false)
const loading = ref(false)
const isListening = ref(false)
const errorMsg = ref('')

const messages = ref([])
const latestResults = ref([])
const latestMode = ref('ai')
const latestModel = ref('gpt-oss-20b')

let recognition = null

const scopes = [
  { id: 'all', tag: '@tudo', label: 'Tudo no Site', shortLabel: 'GPT-OSS-20B', icon: 'pi pi-sparkles', desc: 'Pesquisa completa com IA na base de dados' },
  { id: 'courses', tag: '@cursos', label: 'Cursos', shortLabel: 'Cursos', icon: 'pi pi-graduation-cap', desc: 'Cursos técnicos, preços, níveis e categorias' },
  { id: 'services', tag: '@servicos', label: 'Serviços', shortLabel: 'Serviços', icon: 'pi pi-briefcase', desc: 'Consultoria, engenharia, energia e tecnologia' },
  { id: 'portfolio', tag: '@portfolio', label: 'Portfólio', shortLabel: 'Portfólio', icon: 'pi pi-folder-open', desc: 'Projetos executados pela MUV Group' },
  { id: 'shop', tag: '@loja', label: 'Loja', shortLabel: 'Loja', icon: 'pi pi-shopping-bag', desc: 'Produtos e equipamentos disponíveis' },
  { id: 'workshops', tag: '@workshops', label: 'Workshops', shortLabel: 'Workshops', icon: 'pi pi-calendar', desc: 'Eventos e formações intensivas' }
]

const quickPrompts = [
  { label: 'Cursos disponíveis', text: 'Quais cursos técnicos estão disponíveis na MUV?' },
  { label: 'Energia solar', text: 'Que serviços e produtos de energia solar vocês oferecem?' },
  { label: 'Projetos do portfólio', text: '@portfolio Mostra os projetos realizados pela MUV' },
  { label: 'Produtos da loja', text: '@loja Quais produtos estão disponíveis na loja?' }
]

const shouldShowBar = computed(() => {
  const path = route.path || ''
  if (
    path.startsWith('/admin') ||
    path.startsWith('/management') ||
    path.startsWith('/learn') ||
    path === '/login' ||
    path === '/register'
  ) {
    return false
  }
  return true
})

const activeScopeObj = computed(() => {
  return scopes.find(s => s.id === selectedScope.value) || scopes[0]
})

const speechSupported = computed(() => {
  return typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
})

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatMessage(text) {
  const escaped = escapeHtml(text)
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-zinc-900 dark:text-white">$1</strong>')
    .replace(/\n/g, '<br />')
}

function handleInput() {
  const val = query.value
  showAtMenu.value = /(^|\s)@$/.test(val)
  if (showAtMenu.value) {
    showPlusMenu.value = false
    showScopeMenu.value = false
  }
}

function selectScope(scopeItem, fromAtTrigger = false) {
  selectedScope.value = scopeItem.id
  showScopeMenu.value = false
  showPlusMenu.value = false
  showAtMenu.value = false

  if (fromAtTrigger) {
    query.value = query.value.replace(/(^|\s)@$/, `$1${scopeItem.tag} `)
  }
  nextTick(() => inputRef.value?.focus())
}

function applyQuickPrompt(text) {
  showPlusMenu.value = false
  showScopeMenu.value = false
  showAtMenu.value = false
  query.value = text
  submitQuery()
}

function togglePlusMenu() {
  showPlusMenu.value = !showPlusMenu.value
  showScopeMenu.value = false
  showAtMenu.value = false
}

function toggleScopeMenu() {
  showScopeMenu.value = !showScopeMenu.value
  showPlusMenu.value = false
  showAtMenu.value = false
}

function toggleVoiceInput() {
  if (!speechSupported.value) return

  if (isListening.value && recognition) {
    recognition.stop()
    isListening.value = false
    return
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  recognition = new SpeechRecognition()
  recognition.lang = 'pt-PT'
  recognition.interimResults = false
  recognition.maxAlternatives = 1

  recognition.onstart = () => {
    isListening.value = true
  }

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim()
    if (transcript) {
      query.value = transcript
      submitQuery()
    }
  }

  recognition.onerror = () => {
    isListening.value = false
  }

  recognition.onend = () => {
    isListening.value = false
  }

  recognition.start()
}

async function submitQuery() {
  const text = query.value.trim()
  if (!text || loading.value) return

  showPlusMenu.value = false
  showScopeMenu.value = false
  showAtMenu.value = false
  panelOpen.value = true
  errorMsg.value = ''
  loading.value = true

  const historyPayload = messages.value.slice(-6).map(m => ({
    role: m.role,
    content: m.content
  }))

  messages.value.push({
    id: Date.now(),
    role: 'user',
    content: text
  })
  query.value = ''

  try {
    const res = await api.post('/ai/ask', {
      query: text,
      scope: selectedScope.value,
      history: historyPayload
    })

    const data = res.data?.data || {}
    latestResults.value = Array.isArray(data.results) ? data.results : []
    latestMode.value = data.mode || 'database'
    latestModel.value = data.model || 'openai/gpt-oss-20b'

    messages.value.push({
      id: Date.now() + 1,
      role: 'assistant',
      content: data.answer || 'Sem resposta disponível.',
      results: latestResults.value,
      mode: latestMode.value,
      warning: data.warning || null
    })
  } catch (err) {
    const msg = err.response?.data?.message || 'Não foi possível contactar a MUV AI agora. Tente novamente.'
    errorMsg.value = msg
    messages.value.push({
      id: Date.now() + 1,
      role: 'assistant',
      content: msg,
      results: [],
      isError: true
    })
  } finally {
    loading.value = false
  }
}

function openResult(item) {
  panelOpen.value = false
  if (item.externalLink && item.type === 'workshop') {
    window.open(item.externalLink, '_blank', 'noopener')
    return
  }
  if (item.route) {
    router.push(item.route)
  }
}

function clearConversation() {
  messages.value = []
  latestResults.value = []
  errorMsg.value = ''
  panelOpen.value = false
  nextTick(() => inputRef.value?.focus())
}

function handleClickOutside(e) {
  if (containerRef.value && !containerRef.value.contains(e.target)) {
    showPlusMenu.value = false
    showScopeMenu.value = false
    showAtMenu.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    showPlusMenu.value = false
    showScopeMenu.value = false
    showAtMenu.value = false
    panelOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
  if (recognition && isListening.value) {
    recognition.stop()
  }
})
</script>

<template>
  <div
    v-if="shouldShowBar"
    ref="containerRef"
    class="relative z-40 w-full bg-[#0b1020] dark:bg-[#0a0a0c] border-b border-white/[0.08] py-2.5 px-4 sm:px-8 transition-colors"
  >
    <div class="max-w-3xl mx-auto relative">
      <!-- Pill AI Search Bar -->
      <form
        @submit.prevent="submitQuery"
        class="flex items-center gap-2 rounded-full bg-[#1e1f22] border border-white/10 focus-within:border-emerald-500/60 focus-within:ring-2 focus-within:ring-emerald-500/20 px-3 sm:px-4 h-11 sm:h-12 shadow-lg transition-all"
      >
        <!-- Left + Button -->
        <button
          type="button"
          @click="togglePlusMenu"
          class="w-8 h-8 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          title="Filtros rápidos e sugestões"
          aria-label="Abrir filtros rápidos"
        >
          <i class="pi pi-plus text-sm"></i>
        </button>

        <!-- Search Input -->
        <input
          ref="inputRef"
          v-model="query"
          @input="handleInput"
          @focus="messages.length > 0 && (panelOpen = true)"
          type="text"
          autocomplete="off"
          placeholder="Digite @ para pesquisar cursos, serviços, loja ou pergunte à MUV AI..."
          class="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm text-zinc-100 placeholder-zinc-400"
        />

        <!-- Scope / Model Dropdown Trigger (inspired by Hydrogen selector) -->
        <button
          type="button"
          @click="toggleScopeMenu"
          class="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-zinc-200 hover:bg-white/10 transition-colors shrink-0"
          title="Selecionar área da base de dados (modelo GPT-OSS-20B)"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>{{ activeScopeObj.shortLabel }}</span>
          <i class="pi pi-chevron-down text-[10px] text-zinc-400"></i>
        </button>

        <!-- Voice Input Button -->
        <button
          v-if="speechSupported && !query.trim()"
          type="button"
          @click="toggleVoiceInput"
          class="w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0"
          :class="isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'text-zinc-300 hover:text-white hover:bg-white/10'"
          :title="isListening ? 'A ouvir... clique para parar' : 'Pesquisar por voz'"
          aria-label="Pesquisar por voz"
        >
          <i class="pi pi-microphone text-sm"></i>
        </button>

        <!-- Submit Button -->
        <button
          v-if="query.trim() || loading"
          type="submit"
          :disabled="loading"
          class="w-8 h-8 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 flex items-center justify-center transition-colors shrink-0"
          title="Pesquisar com MUV AI"
          aria-label="Enviar pesquisa"
        >
          <i :class="loading ? 'pi pi-spin pi-spinner' : 'pi pi-arrow-up'" class="text-xs font-bold"></i>
        </button>
      </form>

      <!-- + Quick Menu & @ Trigger Popover -->
      <div
        v-if="showPlusMenu || showAtMenu"
        class="absolute left-0 right-0 sm:right-auto sm:w-96 mt-2 rounded-2xl bg-[#1a1b1f] border border-white/10 shadow-2xl p-2 z-50"
      >
        <div class="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          {{ showAtMenu ? 'Filtrar base de dados com @' : 'Filtros da Base de Dados' }}
        </div>
        <div class="grid grid-cols-2 gap-1 mb-2">
          <button
            v-for="s in scopes"
            :key="s.id"
            type="button"
            @click="selectScope(s, showAtMenu)"
            class="flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs transition-colors"
            :class="selectedScope === s.id ? 'bg-emerald-500/15 text-emerald-300' : 'text-zinc-200 hover:bg-white/5'"
          >
            <i :class="s.icon" class="text-xs text-emerald-400"></i>
            <div class="min-w-0">
              <div class="font-medium truncate">{{ s.tag }}</div>
              <div class="text-[10px] text-zinc-400 truncate">{{ s.label }}</div>
            </div>
          </button>
        </div>

        <template v-if="showPlusMenu">
          <div class="border-t border-white/10 pt-2 mt-1">
            <div class="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Perguntas rápidas
            </div>
            <button
              v-for="p in quickPrompts"
              :key="p.label"
              type="button"
              @click="applyQuickPrompt(p.text)"
              class="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs text-zinc-200 hover:bg-white/5 transition-colors"
            >
              <i class="pi pi-search text-[11px] text-zinc-400"></i>
              <span class="truncate">{{ p.text }}</span>
            </button>
          </div>
        </template>
      </div>

      <!-- Scope / Model Dropdown Menu -->
      <div
        v-if="showScopeMenu"
        class="absolute right-0 mt-2 w-72 rounded-2xl bg-[#1a1b1f] border border-white/10 shadow-2xl p-2 z-50"
      >
        <div class="px-3 py-1.5 flex items-center justify-between">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Modelo & Escopo</span>
          <span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-medium">
            gpt-oss-20b
          </span>
        </div>
        <button
          v-for="s in scopes"
          :key="s.id"
          type="button"
          @click="selectScope(s, false)"
          class="w-full flex items-start gap-2.5 px-3 py-2 rounded-xl text-left transition-colors"
          :class="selectedScope === s.id ? 'bg-white/10 text-white' : 'text-zinc-300 hover:bg-white/5'"
        >
          <i :class="s.icon" class="text-xs mt-0.5 text-emerald-400"></i>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-medium">{{ s.label }}</div>
            <div class="text-[11px] text-zinc-400 leading-snug">{{ s.desc }}</div>
          </div>
          <i v-if="selectedScope === s.id" class="pi pi-check text-xs text-emerald-400 mt-0.5"></i>
        </button>
      </div>

      <!-- AI Response Drawer / Panel -->
      <div
        v-if="panelOpen && (messages.length > 0 || loading)"
        class="mt-2.5 rounded-2xl bg-white dark:bg-[#141519] border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden"
      >
        <!-- Panel Header -->
        <div class="flex items-center justify-between px-4 py-2.5 bg-zinc-50 dark:bg-[#1a1b20] border-b border-black/[0.06] dark:border-white/10">
          <div class="flex items-center gap-2 text-xs">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span class="font-semibold text-zinc-900 dark:text-white">MUV AI</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              {{ latestMode === 'ai' ? latestModel : 'Base de Dados' }}
            </span>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              @click="clearConversation"
              class="px-2.5 py-1 rounded-lg text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              Limpar
            </button>
            <button
              type="button"
              @click="panelOpen = false"
              class="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Fechar painel"
            >
              <i class="pi pi-times text-xs"></i>
            </button>
          </div>
        </div>

        <!-- Messages & Database Results -->
        <div class="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="space-y-3"
          >
            <!-- User Bubble -->
            <div v-if="msg.role === 'user'" class="flex justify-end">
              <div class="max-w-[85%] rounded-2xl rounded-br-sm bg-zinc-900 dark:bg-emerald-600 text-white px-3.5 py-2 text-sm">
                {{ msg.content }}
              </div>
            </div>

            <!-- Assistant Answer -->
            <div v-else class="space-y-3">
              <div
                class="rounded-2xl rounded-bl-sm px-4 py-3 text-sm leading-relaxed"
                :class="msg.isError
                  ? 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900/50'
                  : 'bg-zinc-100 dark:bg-[#1e1f24] text-zinc-700 dark:text-zinc-200'"
                v-html="formatMessage(msg.content)"
              ></div>

              <!-- Structured Database Result Cards -->
              <div
                v-if="msg.results && msg.results.length > 0"
                class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <button
                  v-for="(item, idx) in msg.results"
                  :key="idx"
                  type="button"
                  @click="openResult(item)"
                  class="group flex items-start gap-3 p-3 rounded-xl text-left bg-zinc-50 dark:bg-[#1a1b20] hover:bg-emerald-50/60 dark:hover:bg-emerald-500/10 border border-black/[0.07] dark:border-white/10 hover:border-emerald-500/40 transition-all"
                >
                  <div class="w-11 h-11 rounded-lg bg-zinc-200 dark:bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center">
                    <img
                      v-if="item.image"
                      :src="item.image"
                      :alt="item.title"
                      class="w-full h-full object-cover"
                    />
                    <i v-else class="pi pi-compass text-emerald-500 text-sm"></i>
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 mb-0.5">
                      <span class="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                        {{ item.badge }}
                      </span>
                      <span v-if="item.price" class="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                        {{ item.price }}
                      </span>
                    </div>
                    <div class="text-xs font-semibold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                      {{ item.title }}
                    </div>
                    <div v-if="item.subtitle" class="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-0.5">
                      {{ item.subtitle }}
                    </div>
                  </div>
                  <i class="pi pi-arrow-up-right text-[11px] text-zinc-400 group-hover:text-emerald-500 shrink-0 mt-1"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- Loading indicator -->
          <div v-if="loading" class="flex items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400 px-2 py-1">
            <i class="pi pi-spin pi-spinner text-emerald-500"></i>
            <span>A pesquisar na base de dados com GPT-OSS-20B...</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
