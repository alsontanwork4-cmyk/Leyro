<template>
  <!-- Custom Home Content: Full Page Mode -->
  <div v-if="homeContent" class="min-h-screen">
    <!-- iframe mode -->
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <!-- HTML mode - SECURITY: homeContent is admin-only setting, XSS risk is acceptable -->
    <div v-else v-html="homeContent"></div>
  </div>

  <!-- Default Home Page -->
  <div
    v-else
    class="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-gray-50 via-primary-50/30 to-gray-100 dark:from-dark-950 dark:via-dark-900 dark:to-dark-950"
  >
    <!-- Background Decorations -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        class="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gray-200/50 dark:bg-gray-800/20 blur-3xl"
      ></div>
      <div
        class="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gray-300/30 dark:bg-gray-900/40 blur-3xl"
      ></div>
      <div
        class="absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-gray-200/40 dark:bg-gray-800/20 blur-3xl"
      ></div>
      <div
        class="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-gray-100/50 dark:bg-gray-900/30 blur-3xl"
      ></div>
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"
      ></div>
    </div>

    <!-- Header -->
    <header class="relative z-20 px-6 py-4">
      <nav class="mx-auto flex max-w-6xl items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center">
          <div class="h-10 w-10 overflow-hidden rounded-xl shadow-md">
            <img :src="siteLogo || '/logo.png'" alt="Logo" class="h-full w-full object-contain" />
          </div>
        </div>

        <!-- Nav Actions -->
        <div class="flex items-center gap-3">
          <!-- Language Switcher -->
          <LocaleSwitcher />

          <!-- Doc Link -->
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-800 dark:hover:text-white"
            :title="t('home.viewDocs')"
          >
            <Icon name="book" size="md" />
          </a>

          <!-- Theme Toggle -->
          <button
            @click="toggleTheme"
            class="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-800 dark:hover:text-white"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>

          <!-- Login / Dashboard Button -->
          <router-link
            v-if="isAuthenticated"
            :to="dashboardPath"
            class="inline-flex items-center gap-1.5 rounded-full bg-gray-900 py-1 pl-1 pr-2.5 transition-colors hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-gray-900"
            >
              {{ userInitial }}
            </span>
            <span class="text-xs font-medium text-white">{{ t('home.dashboard') }}</span>
            <svg
              class="h-3 w-3 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </router-link>
          <router-link
            v-else
            to="/login"
            class="inline-flex items-center rounded-full bg-gray-900 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            {{ t('home.login') }}
          </router-link>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="relative z-10 flex-1 px-6 py-16">
      <div class="mx-auto max-w-6xl">
        
        <!-- Hero Section - Centered Modern -->
        <div class="mb-24 flex flex-col items-center text-center">
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200/60 bg-white/50 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-dark-700/60 dark:bg-dark-800/50">
            <span class="flex h-2 w-2 rounded-full bg-primary-500"></span>
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-dark-200">Enterprise AI Gateway</span>
          </div>
          
          <h1 class="mb-6 max-w-4xl text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
            One API, 
            <span class="relative inline-block min-w-[200px] sm:min-w-[280px] lg:min-w-[360px] text-center">
              <Transition name="slide-up" mode="out-in">
                <span :key="currentWord" class="inline-block bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent pb-2">
                  {{ currentWord }}
                </span>
              </Transition>
            </span> 
            Models.
          </h1>
          
          <p class="mb-10 max-w-2xl text-lg text-gray-600 dark:text-dark-300 sm:text-xl">
            {{ siteSubtitle }} seamlessly connecting you to the world's best AI models without the headache of managing multiple platforms.
          </p>

          <div class="flex flex-col items-center gap-4 sm:flex-row">
            <router-link
              :to="isAuthenticated ? dashboardPath : '/login'"
              class="btn btn-primary px-8 py-3.5 text-base font-semibold shadow-xl shadow-gray-900/10 transition-all hover:scale-105 dark:shadow-white/5"
            >
              {{ isAuthenticated ? t('home.goToDashboard') : t('home.getStarted') }}
              <Icon name="arrowRight" size="md" class="ml-2" :stroke-width="2" />
            </router-link>
            <a v-if="docUrl" :href="docUrl" target="_blank" class="btn border border-gray-200 bg-white px-8 py-3.5 text-base font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900 dark:border-dark-700 dark:bg-dark-800 dark:text-dark-200 dark:hover:bg-dark-700">
              Read Documentation
            </a>
          </div>
        </div>

        <!-- Pain Point vs Solution Section -->
        <div class="mb-32">
          <div class="mb-12 text-center">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white">The AI Integration Nightmare</h2>
            <p class="mt-4 text-gray-600 dark:text-dark-400">Why developers are switching to Leryo.</p>
          </div>
          
          <div class="grid gap-8 lg:grid-cols-2">
            <!-- Pain Points -->
            <div class="overflow-hidden rounded-3xl border border-red-100 bg-red-50/30 dark:border-red-900/30 dark:bg-red-900/10 flex flex-col">
              <div class="h-48 w-full border-b border-red-100/50 bg-white/50 dark:border-red-900/30 dark:bg-dark-950 overflow-hidden relative">
                <div class="absolute inset-0 bg-gradient-to-t from-red-50/80 to-transparent dark:from-red-900/20 z-10"></div>
                <img src="/chaos.png" alt="Chaos Illustration" class="h-full w-full object-cover opacity-80 mix-blend-multiply dark:mix-blend-screen dark:opacity-60" />
              </div>
              <div class="p-8 flex-1">
                <div class="mb-6 flex items-center gap-3">
                  <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400">
                    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </div>
                  <h3 class="text-xl font-bold text-gray-900 dark:text-white">Without Leryo</h3>
                </div>
                <ul class="space-y-4">
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-red-500">✗</span>
                    <span class="text-gray-700 dark:text-dark-300">Managing dozens of scattered API keys and SDKs.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-red-500">✗</span>
                    <span class="text-gray-700 dark:text-dark-300">Unpredictable billing across 10+ different platforms.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-red-500">✗</span>
                    <span class="text-gray-700 dark:text-dark-300">Frequent rate limits causing unexpected application downtime.</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <!-- Solution -->
            <div class="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-glass dark:border-dark-700 dark:bg-dark-900 flex flex-col">
              <div class="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gray-100 opacity-50 blur-3xl dark:bg-gray-800"></div>
              
              <div class="h-48 w-full border-b border-gray-100 bg-gray-50/50 dark:border-dark-800 dark:bg-dark-950 overflow-hidden relative">
                <div class="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent dark:from-dark-900/80 z-10"></div>
                <img src="/order.png" alt="Order Illustration" class="h-full w-full object-cover mix-blend-multiply dark:mix-blend-screen dark:opacity-80" />
              </div>
              
              <div class="p-8 relative z-10 flex-1">
                <div class="mb-6 flex items-center gap-3">
                  <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-md">
                    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 class="text-xl font-bold text-gray-900 dark:text-white">With Leryo</h3>
                </div>
                <ul class="space-y-4">
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-gray-900 dark:text-white">✓</span>
                    <span class="text-gray-700 dark:text-dark-300"><strong>One unified API key</strong> compatible with OpenAI's format for everything.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-gray-900 dark:text-white">✓</span>
                    <span class="text-gray-700 dark:text-dark-300"><strong>Centralized billing:</strong> Top up once, pay as you go for any model.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-gray-900 dark:text-white">✓</span>
                    <span class="text-gray-700 dark:text-dark-300"><strong>High availability</strong> with automatic smart retries and load balancing.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-1 shrink-0 text-green-500 dark:text-green-400">
                      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </span>
                    <span class="text-gray-700 dark:text-dark-300"><strong>Wholesale Pricing:</strong> Access premium AI models at highly disruptive, cost-effective rates.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Terminal & Interactive Code Section -->
        <div class="mb-32">
          <div class="mx-auto max-w-3xl">
            <div class="terminal-container w-full">
              <div class="terminal-window !w-full">
                <!-- Window header -->
                <div class="terminal-header">
                  <div class="terminal-buttons">
                    <span class="btn-close"></span>
                    <span class="btn-minimize"></span>
                    <span class="btn-maximize"></span>
                  </div>
                  <span class="terminal-title">integration.sh</span>
                </div>
                <!-- Terminal content -->
                <div class="terminal-body">
                  <div class="code-line line-1">
                    <span class="code-comment"># Drop-in replacement for OpenAI SDK</span>
                  </div>
                  <div class="code-line line-2">
                    <span class="code-prompt">import</span>
                    <span class="code-cmd">OpenAI</span>
                    <span class="code-flag">from</span>
                    <span class="code-url">"openai"</span>
                  </div>
                  <div class="code-line line-3">
                    <span class="code-prompt">const</span>
                    <span class="code-cmd">client = new</span>
                    <span class="code-url">OpenAI({</span>
                  </div>
                  <div class="code-line line-4 pl-8">
                    <span class="code-flag">baseURL:</span>
                    <span class="code-response">"https://api.leryo.com/v1",</span>
                  </div>
                  <div class="code-line line-4 pl-8">
                    <span class="code-flag">apiKey:</span>
                    <span class="code-response">"sk-leryo-..."</span>
                  </div>
                  <div class="code-line line-4">
                    <span class="code-url">})</span>
                  </div>
                  <div class="code-line line-4 mt-2">
                    <span class="code-prompt">const</span>
                    <span class="code-cmd">response = await</span>
                    <span class="code-url">client.chat.completions.create({</span>
                  </div>
                  <div class="code-line line-4 pl-8">
                    <span class="code-flag">model:</span>
                    <span class="code-response">"claude-3-opus", <span class="code-comment">// Or gemini-pro, llama-3, etc.</span></span>
                  </div>
                  <div class="code-line line-4 pl-8">
                    <span class="code-flag">messages:</span>
                    <span class="code-response">[{ role: "user", content: "Hello!" }]</span>
                  </div>
                  <div class="code-line line-4">
                    <span class="code-url">})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Features Bento Grid -->
        <div class="mb-32">
          <div class="mb-12 text-center">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white">Enterprise Features</h2>
            <p class="mt-4 text-gray-600 dark:text-dark-400">Everything you need to scale your AI applications.</p>
          </div>
          <div class="grid gap-6 md:grid-cols-3">
            <!-- Feature 1 -->
            <div class="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-glass dark:border-dark-700 dark:bg-dark-900">
              <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-900 transition-transform group-hover:scale-110 dark:bg-dark-800 dark:text-white">
                <Icon name="dollar" size="xl" />
              </div>
              <h3 class="mb-3 text-xl font-bold text-gray-900 dark:text-white">Cheaper than official API</h3>
              <p class="text-gray-600 dark:text-dark-400">Access all top-tier models at highly discounted wholesale rates compared to paying providers directly.</p>
            </div>
            
            <!-- Feature 2 -->
            <div class="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-glass dark:border-dark-700 dark:bg-dark-900">
              <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-900 transition-transform group-hover:scale-110 dark:bg-dark-800 dark:text-white">
                <Icon name="sparkles" size="xl" />
              </div>
              <h3 class="mb-3 text-xl font-bold text-gray-900 dark:text-white">Support Multi Modal</h3>
              <p class="text-gray-600 dark:text-dark-400">Process text, images, and documents seamlessly through a single unified gateway.</p>
            </div>
            
            <!-- Feature 3 -->
            <div class="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-glass dark:border-dark-700 dark:bg-dark-900">
              <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-900 transition-transform group-hover:scale-110 dark:bg-dark-800 dark:text-white">
                <Icon name="chatBubble" size="xl" />
              </div>
              <h3 class="mb-3 text-xl font-bold text-gray-900 dark:text-white">With Live Support</h3>
              <p class="text-gray-600 dark:text-dark-400">Get instant resolutions with our 24/7 dedicated engineering team ready to help you scale.</p>
            </div>
          </div>
        </div>

        <!-- Supported Providers -->
        <div class="mb-8 text-center">
          <h2 class="mb-3 text-3xl font-bold text-gray-900 dark:text-white">
            {{ t('home.providers.title') }}
          </h2>
          <p class="text-gray-600 dark:text-dark-400">
            {{ t('home.providers.description') }}
          </p>
        </div>

        <div class="mb-16 flex flex-wrap items-center justify-center gap-4">
          <!-- Claude -->
          <div class="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-glass dark:border-dark-700 dark:bg-dark-900">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-900 dark:bg-dark-800 dark:text-white">
              <ModelIcon model="claude" size="24px" monochrome />
            </div>
            <div>
              <div class="text-sm font-bold text-gray-900 dark:text-white">{{ t('home.providers.claude') }}</div>
              <div class="text-xs text-gray-500">{{ t('home.providers.supported') }}</div>
            </div>
          </div>
          <!-- GPT -->
          <div class="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-glass dark:border-dark-700 dark:bg-dark-900">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-900 dark:bg-dark-800 dark:text-white">
              <ModelIcon model="gpt" size="24px" monochrome />
            </div>
            <div>
              <div class="text-sm font-bold text-gray-900 dark:text-white">GPT</div>
              <div class="text-xs text-gray-500">{{ t('home.providers.supported') }}</div>
            </div>
          </div>
          <!-- Gemini -->
          <div class="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-glass dark:border-dark-700 dark:bg-dark-900">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-900 dark:bg-dark-800 dark:text-white">
              <ModelIcon model="gemini" size="24px" monochrome />
            </div>
            <div>
              <div class="text-sm font-bold text-gray-900 dark:text-white">{{ t('home.providers.gemini') }}</div>
              <div class="text-xs text-gray-500">{{ t('home.providers.supported') }}</div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="relative z-10 border-t border-gray-200/50 px-6 py-8 dark:border-dark-800/50">
      <div
        class="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 text-center sm:flex-row sm:text-left"
      >
        <p class="text-sm text-gray-500 dark:text-dark-400">
          &copy; {{ currentYear }} {{ siteName }}. {{ t('home.footer.allRightsReserved') }}
        </p>
        <div class="flex items-center gap-4">
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-dark-400 dark:hover:text-white"
          >
            {{ t('home.docs') }}
          </a>
          <a
            :href="githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-dark-400 dark:hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import Icon from '@/components/icons/Icon.vue'
import ModelIcon from '@/components/common/ModelIcon.vue'

const { t } = useI18n()

const authStore = useAuthStore()
const appStore = useAppStore()

// Site settings - directly from appStore (already initialized from injected config)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Leryo')
const siteLogo = computed(() => appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '')
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle || 'AI API Gateway Platform')
const docUrl = computed(() => appStore.cachedPublicSettings?.doc_url || appStore.docUrl || '')
const homeContent = computed(() => appStore.cachedPublicSettings?.home_content || '')

// Check if homeContent is a URL (for iframe display)
const isHomeContentUrl = computed(() => {
  const content = homeContent.value.trim()
  return content.startsWith('http://') || content.startsWith('https://')
})

// Theme
const isDark = ref(document.documentElement.classList.contains('dark'))

// GitHub URL
const githubUrl = 'https://github.com/Wei-Shaw/leryo'

// Auth state
const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
const dashboardPath = computed(() => isAdmin.value ? '/admin/dashboard' : '/dashboard')
const userInitial = computed(() => {
  const user = authStore.user
  if (!user || !user.email) return ''
  return user.email.charAt(0).toUpperCase()
})

// Current year for footer
const currentYear = computed(() => new Date().getFullYear())

// Toggle theme
function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

// Dynamic words for Hero section
const heroWords = ['Multiple', 'Cheaper']
const currentWordIndex = ref(0)
const currentWord = computed(() => heroWords[currentWordIndex.value])
let wordInterval: ReturnType<typeof setInterval>

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme')
  if (
    savedTheme === 'dark' ||
    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
}

onMounted(() => {
  initTheme()

  // Start word cycle
  wordInterval = setInterval(() => {
    currentWordIndex.value = (currentWordIndex.value + 1) % heroWords.length
  }, 2500)

  // Check auth state
  authStore.checkAuth()

  // Ensure public settings are loaded (will use cache if already loaded from injected config)
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
})

onUnmounted(() => {
  if (wordInterval) clearInterval(wordInterval)
})
</script>

<style scoped>
/* Slide Up Transition */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.4s ease;
}
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Terminal Container */
.terminal-container {
  position: relative;
  display: inline-block;
}

/* Terminal Window */
.terminal-window {
  width: 420px;
  background: #ffffff;
  border-radius: 14px;
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transform: perspective(1000px) rotateX(2deg) rotateY(-2deg);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.terminal-window:hover {
  transform: perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-4px);
  box-shadow:
    0 30px 60px -12px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(0, 0, 0, 0.08);
}

/* Terminal Header */
.terminal-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #f8f9fa;
  border-bottom: 1px solid #e5e7eb;
}

.terminal-buttons {
  display: flex;
  gap: 8px;
}

.terminal-buttons span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #d1d5db;
  border: 1px solid rgba(0,0,0,0.1);
}

.btn-close:hover { background: #ef4444; }
.btn-minimize:hover { background: #eab308; }
.btn-maximize:hover { background: #22c55e; }

.terminal-title {
  flex: 1;
  text-align: center;
  font-size: 12px;
  font-family: ui-monospace, monospace;
  color: #6b7280;
  margin-right: 52px;
  font-weight: 500;
}

/* Terminal Body */
.terminal-body {
  padding: 20px 24px;
  font-family: ui-monospace, 'Fira Code', monospace;
  font-size: 14px;
  line-height: 2;
  background: #fafafa;
}

.code-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  opacity: 0;
  animation: line-appear 0.5s ease forwards;
}

.line-1 { animation-delay: 0.3s; }
.line-2 { animation-delay: 1s; }
.line-3 { animation-delay: 1.8s; }
.line-4 { animation-delay: 2.5s; }

@keyframes line-appear {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

.code-prompt { color: #111827; font-weight: bold; }
.code-cmd { color: #374151; font-weight: 600; }
.code-flag { color: #6b7280; }
.code-url { color: #111827; }
.code-comment { color: #9ca3af; font-style: italic; }
.code-success {
  color: #111827;
  background: rgba(0, 0, 0, 0.05);
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  border: 1px solid rgba(0,0,0,0.1);
}
.code-response { color: #4b5563; }

/* Blinking Cursor */
.cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background: #111827;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

/* Dark mode adjustments */
:deep(.dark) .terminal-window {
  background: #0a0a0a;
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.8),
    0 0 0 1px rgba(255, 255, 255, 0.1);
}

:deep(.dark) .terminal-header {
  background: #111;
  border-bottom: 1px solid #222;
}

:deep(.dark) .terminal-buttons span {
  background: #333;
  border: 1px solid rgba(255,255,255,0.1);
}

:deep(.dark) .terminal-body {
  background: #000000;
}

:deep(.dark) .code-prompt { color: #fff; }
:deep(.dark) .code-cmd { color: #ccc; }
:deep(.dark) .code-flag { color: #888; }
:deep(.dark) .code-url { color: #fff; }
:deep(.dark) .code-comment { color: #666; }
:deep(.dark) .code-success {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255,255,255,0.2);
}
:deep(.dark) .code-response { color: #aaa; }
:deep(.dark) .cursor { background: #fff; }
</style>
