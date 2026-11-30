<template>
  <div id="app">
    <div v-if="isOffline" class="offline-banner" role="status">📡 Kamu sedang offline — perubahan baru belum tersimpan ke server.</div>
    <!-- Deployment landing-only (project Vercel terpisah, VITE_SITE_MODE=landing):
         cuma tampilkan LandingPage, gak pernah nyentuh auth/app sama sekali.
         CTA di LandingPage nge-link keluar ke APP_URL (deployment app beneran). -->
    <LandingPage v-if="SITE_MODE === 'landing'" :app-url="APP_URL" />

    <template v-else>
    <!-- Loading awal (cek session) -->
    <div v-if="store.loading" class="auth-loading">
      <div class="auth-loading-inner">
        <div class="auth-logo-stage">
          <div class="auth-logo-halo"></div>
          <div class="auth-logo-ring"></div>
          <div class="auth-logo-float">
            <BrandLogo :size="64" />
          </div>
          <span class="auth-spark s1">✦</span>
          <span class="auth-spark s2">✦</span>
        </div>
        <div class="auth-loading-brand">Soulmate Planner</div>
        <div class="auth-loading-dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="auth-loading-hint">Menyiapkan rencana bahagiamu…</div>
      </div>
    </div>

    <!-- Belum login -->
    <LoginPage v-else-if="!store.user" />

    <!-- App utama (sudah onboarding DAN masih trial/sudah bayar — kalau
         trial habis & belum bayar, jatuh ke PaymentPage di bawah meski
         onboarded=true, ini yang bikin "kunci total" jalan) -->
    <template v-else-if="store.onboarded && store.hasAccess && !store.forcePaywall">
      <!-- ══ Header PC ══ -->
      <header v-if="!isMobile" class="app-header">
        <div class="app-brand">
          <BrandLogo :size="24" />
          <span>Soulmate Planner</span>
        </div>

        <nav class="tabs-nav" ref="tabsNav">
          <div class="tabs" ref="tabBar" @dragover.prevent="onTabBarDragOver">
            <button
              v-for="tab in visibleTabs"
              :key="tab.tab"
              class="tab"
              :class="{ active: store.activeTab === tab.tab }"
              :data-tab="tab.tab"
              draggable="true"
              @click="switchTab(tab.tab)"
              @dragstart="onTabDragStart($event, tab.tab)"
              @dragend="onTabDragEnd"
            >{{ tab.label }}</button>
          </div>

          <!-- Tab yang tidak muat dipindah ke sini -->
          <div v-if="overflowTabs.length" class="tab-more" ref="moreWrap">
            <button class="tab tab-more-btn" :class="{ active: overflowActive }" @click="showMoreMenu = !showMoreMenu">
              Lainnya
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" :style="{ transform: showMoreMenu ? 'rotate(180deg)' : '' }"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div v-if="showMoreMenu" class="pop-menu tab-more-menu">
              <button
                v-for="tab in overflowTabs"
                :key="tab.tab"
                class="pop-item"
                :class="{ active: store.activeTab === tab.tab }"
                @click="switchTab(tab.tab); showMoreMenu = false"
              >{{ tab.label }}</button>
            </div>
          </div>
        </nav>

        <div class="app-actions">
          <button class="app-user" title="Profil & Informasi" @click="showProfile = true">
            <img v-if="userAvatar" :src="userAvatar" class="user-avatar" :alt="userName">
            <span v-else class="user-initial">{{ userName?.[0]?.toUpperCase() }}</span>
          </button>
          <div class="act-menu" ref="actMenu">
            <button class="icon-btn act-menu-btn" :class="{ open: showActMenu }" @click="showActMenu = !showActMenu" title="Menu">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
            </button>
            <div v-if="showActMenu" class="pop-menu act-menu-pop">
              <button class="pop-item" @click="showProfile = true; showActMenu = false">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
                Profil &amp; Informasi
              </button>
              <div class="pop-sep"></div>
              <button class="pop-item" :disabled="syncing" @click="syncNow">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" :class="{ 'ic-spin': syncing }"><path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-7.6-4.2"/><path d="M3 12a9 9 0 0 1 9-9 9 9 0 0 1 7.6 4.2"/><path d="M20 3v5h-5M4 21v-5h5"/></svg>
                {{ syncing ? 'Menyinkronkan…' : 'Sinkronkan sekarang' }}
              </button>
              <button class="pop-item" @click="store.startTour(); showActMenu = false">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 .83c0 1.67-2.5 2.5-2.5 2.5"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg>
                Panduan
              </button>
              <button v-if="showInstall" class="pop-item" @click="onInstall">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v13M8 12l4 4 4-4"/><path d="M3 18h18v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1z"/></svg>
                Install aplikasi
              </button>
              <button class="pop-item" @click="store.exportAll(); showActMenu = false">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v13M8 12l4 4 4-4"/><path d="M3 18h18v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1z"/></svg>
                Ekspor data
              </button>
              <button class="pop-item" @click="importAllRef?.click(); showActMenu = false">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 16V3M8 7l4-4 4 4"/><path d="M3 18h18v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1z"/></svg>
                Impor data
              </button>
              <div class="pop-sep"></div>
              <button class="pop-item danger" @click="store.signOut()">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                Keluar
              </button>
            </div>
          </div>
          <input ref="importAllRef" type="file" accept=".json" hidden @change="onImportAll">
        </div>
      </header>

      <!-- ══ Header mobile ══ -->
      <MobileHeader v-else @toggle-menu="mobileMenuOpen = !mobileMenuOpen" />

      <main class="panels">
        <HomeTab      v-show="store.activeTab === 'home'" />
        <GuestsTab    v-show="store.activeTab === 'tamu'" />
        <BudgetTab    v-show="store.activeTab === 'budget'" />
        <FinanceTab   v-show="store.activeTab === 'keuangan'" />
        <VendorTab    v-show="store.activeTab === 'vendor'" />
        <GiftsTab v-show="store.activeTab === 'gifts'" />
        <AdminTab     v-show="store.activeTab === 'admin'" />
        <ChecklistTab v-show="store.activeTab === 'checklist'" />
        <TimelineView v-show="store.activeTab === 'timeline'" />
        <RundownTab   v-show="store.activeTab === 'rundown'" />
      </main>

      <!-- Single global BulkBar + BulkEditModal -->
      <template v-if="isBulkTab">
        <div v-if="store.selectedCount > 0" class="bulkbar show">
          <span class="count"><b>{{ store.selectedCount }}</b> dipilih</span>
          <button v-if="store.activeTab !== 'budget'" class="bbtn primary" @click="showBulk = true">Ubah Status</button>
          <button class="bbtn danger" @click="store.bulkDelete(store.activeTab)">Hapus</button>
          <button class="bbtn x" title="Batal pilih" @click="store.clearSelected()">&times;</button>
        </div>
        <BulkEditModal :show="showBulk" :tab="store.activeTab" @close="showBulk = false" @applied="showBulk = false" />
      </template>

      <!-- ══ Navigasi mobile ══ -->
      <template v-if="isMobile">
        <MobileQuickAddFab v-show="!isBulkActive" />
        <MobileBottomNav v-show="!isBulkActive" />
        <MobileSidebar
          :open="mobileMenuOpen || store.tourSidebarOpen"
          @close="mobileMenuOpen = false"
          @profile="mobileMenuOpen = false; showProfile = true"
        />
      </template>

      <ProfileModal v-if="showProfile" @close="showProfile = false" />
      <InstallGuideModal v-if="showInstallGuide" @close="showInstallGuide = false" />
      <ConfirmDialog />
      <ToastNotif />
      <WelcomeGuide v-if="store.showWelcomeGuide" />
    </template>

    <!-- Onboarding (welcome) — dipicu dari tombol "Mulai" di PaymentPage -->
    <OnboardingFlow v-else-if="store.beginOnboarding" />

    <!-- Belum onboarding, ATAU sudah tapi trial habis & belum bayar -->
    <PaymentPage v-else />
    </template>

    <!-- Di luar gerbang login & landing: selalu cek pembaruan SW -->
    <UpdatePrompt :auto-reload="SITE_MODE === 'landing'" />
  </div>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useWeddingStore } from './stores/wedding'
import { WP_TABS } from './data/constants'
import { useInstallPWA } from './composables/useInstallPWA'

const LandingPage    = defineAsyncComponent(() => import('./views/LandingPage.vue'))
import LoginPage      from './views/LoginPage.vue'
const PaymentPage    = defineAsyncComponent(() => import('./views/PaymentPage.vue'))
const OnboardingFlow = defineAsyncComponent(() => import('./views/OnboardingFlow.vue'))
const WelcomeGuide   = defineAsyncComponent(() => import('./views/WelcomeGuide.vue'))

import HomeTab      from './views/HomeTab.vue'
import GuestsTab    from './views/GuestsTab.vue'
import BudgetTab    from './views/BudgetTab.vue'
import FinanceTab   from './views/FinanceTab.vue'
import VendorTab    from './views/VendorTab.vue'
import GiftsTab from './views/GiftsTab.vue'
import AdminTab     from './views/AdminTab.vue'
import ChecklistTab from './views/ChecklistTab.vue'
import TimelineView from './views/TimelineView.vue'
const RundownTab   = defineAsyncComponent(() => import('./views/RundownTab.vue'))
const BulkEditModal     = defineAsyncComponent(() => import('./components/modals/BulkEditModal.vue'))
const ProfileModal      = defineAsyncComponent(() => import('./components/modals/ProfileModal.vue'))
const InstallGuideModal = defineAsyncComponent(() => import('./components/InstallGuideModal.vue'))
import UpdatePrompt from './components/UpdatePrompt.vue'
import ToastNotif   from './components/ToastNotif.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'
import BrandLogo     from './components/BrandLogo.vue'

import { useIsMobile } from './mobile layout/useIsMobile'
import MobileHeader    from './mobile layout/MobileHeader.vue'
import MobileBottomNav from './mobile layout/MobileBottomNav.vue'
import MobileQuickAddFab from './mobile layout/MobileQuickAddFab.vue'
import MobileSidebar   from './mobile layout/MobileSidebar.vue'
import { useReminderNotifications } from './composables/useReminderNotifications'

// Deployment ini landing-only kalau VITE_SITE_MODE=landing di-set (project
// Vercel terpisah dari app aslinya). Default (unset) = app biasa, gak pernah
// nampilin LandingPage — biar app yang login duluan gak ke-redirect ke landing
// pas session-nya masih aktif. VITE_APP_URL nunjuk ke deployment app beneran,
// dipakai LandingPage buat nge-link CTA-nya keluar (bukan sesama origin).
const _urlParams = new URLSearchParams(window.location.search)
const _legalPages = ['syarat-ketentuan', 'kebijakan-refund', 'faq', 'kontak']
const SITE_MODE = import.meta.env.VITE_SITE_MODE || (_urlParams.get('landing') === '1' || _legalPages.includes(_urlParams.get('page')) ? 'landing' : 'app')
const APP_URL    = import.meta.env.VITE_APP_URL || 'https://wedding-planner-ruddy-six.vercel.app/'

const store        = useWeddingStore()
const { showInstall, needsManualGuide, install } = useInstallPWA() // desktop header only
const showInstallGuide = ref(false)

// iOS (mis. iPad yang render header desktop) nggak punya API install —
// buka panduan manual, bukan prompt otomatis yang nggak akan pernah ada.
async function onInstall() {
  showActMenu.value = false
  if (needsManualGuide.value) { showInstallGuide.value = true; return }
  await install()
}
const { checkReminders } = useReminderNotifications()
const tabBar       = ref(null)
const tabsNav      = ref(null)
const moreWrap     = ref(null)
const actMenu      = ref(null)
const importAllRef = ref(null)
const showBulk     = ref(false)
const showMoreMenu = ref(false)
const showActMenu  = ref(false)
const showProfile  = ref(false)
const syncing      = ref(false)
const isOffline    = ref(typeof navigator !== 'undefined' ? !navigator.onLine : false)
function setOnlineStatus() { isOffline.value = !navigator.onLine }
const visibleCount = ref(WP_TABS.length)

// Jaring pengaman manual kalau ada perubahan pasangan yang kelewat —
// jalur otomatisnya (app kembali ke depan / realtime nyambung ulang)
// ada di store.refetchAll(). force: abaikan throttle, quiet: false biar
// user dapat konfirmasi kalau sudah selesai.
async function syncNow() {
  if (syncing.value) return
  syncing.value = true
  try {
    await store.refetchAll({ force: true, quiet: false })
  } finally {
    syncing.value = false
    showActMenu.value = false
  }
}

const isMobile       = useIsMobile()
const mobileMenuOpen = ref(false)

const userAvatar = computed(() => store.user?.user_metadata?.avatar_url)
const userName   = computed(() => store.user?.user_metadata?.full_name || store.user?.email?.split('@')[0] || '')

const BULK_TABS   = ['tamu', 'vendor', 'budget', 'gifts']
const isBulkTab   = computed(() => BULK_TABS.includes(store.activeTab))
const isBulkActive = computed(() => isBulkTab.value && store.selectedCount > 0)

let dragTabId      = null
let tabJustDragged = false

const orderedTabs = computed(() => {
  const order = store.tabOrder
  if (!order.length) return WP_TABS
  const known = order.map(id => WP_TABS.find(t => t.tab === id)).filter(Boolean)
  const rest  = WP_TABS.filter(t => !order.includes(t.tab))
  return [...known, ...rest]
})

// Tab yang muat vs yang dipindah ke menu "Lainnya" (dihitung dari lebar header)
const visibleTabs    = computed(() => orderedTabs.value.slice(0, visibleCount.value))
const overflowTabs   = computed(() => orderedTabs.value.slice(visibleCount.value))
const overflowActive = computed(() => overflowTabs.value.some(t => t.tab === store.activeTab))

// Lebar tiap tab (px), diukur dari DOM. Dipakai untuk hitung berapa yang muat.
let tabWidths = []

async function measureTabs() {
  if (isMobile.value || !store.onboarded) return
  visibleCount.value = orderedTabs.value.length   // tampilkan semua dulu utk diukur
  await nextTick()
  if (!tabBar.value) return
  const gap = 6
  tabWidths = [...tabBar.value.querySelectorAll('.tab')]
    .map(el => el.getBoundingClientRect().width + gap)
  recompute()
}

function recompute() {
  if (!tabsNav.value || !tabWidths.length) return
  const navW = tabsNav.value.clientWidth
  const PILL = 18    // padding + border pill .tabs
  const MORE = 112   // ruang tombol "Lainnya"
  const total = tabWidths.reduce((a, b) => a + b, 0) + PILL
  if (total <= navW) { visibleCount.value = tabWidths.length; return }
  let used = PILL + MORE, count = 0
  for (const w of tabWidths) {
    if (used + w <= navW) { used += w; count++ } else break
  }
  visibleCount.value = Math.max(count, 1)
}

function switchTab(tab) {
  if (tabJustDragged) return
  if (store.activeTab === tab) return
  store.clearSelected()
  showBulk.value = false
  store.activeTab = tab
}

function onTabDragStart(e, tabId) {
  dragTabId = tabId
  e.currentTarget?.classList.add('dragging')
  tabBar.value?.classList.add('reordering')
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
}

function onTabBarDragOver(e) {
  if (!dragTabId || !tabBar.value) return
  const dragging = tabBar.value.querySelector(`.tab[data-tab="${dragTabId}"]`)
  if (!dragging) return
  const tabs = [...tabBar.value.querySelectorAll('.tab:not(.dragging)')]
  const after = tabs.find(t => {
    const r = t.getBoundingClientRect()
    return e.clientX < r.left + r.width / 2
  })
  if (after) tabBar.value.insertBefore(dragging, after)
  else tabBar.value.appendChild(dragging)
}

function onTabDragEnd(e) {
  e.currentTarget?.classList.remove('dragging')
  tabBar.value?.classList.remove('reordering')
  if (tabBar.value) {
    // Gabung urutan tab yg terlihat (dari DOM) + tab di menu "Lainnya" (di akhir)
    const visibleOrder  = [...tabBar.value.querySelectorAll('.tab')].map(t => t.dataset.tab).filter(Boolean)
    const overflowOrder = overflowTabs.value.map(t => t.tab)
    store.saveTabOrder([...visibleOrder, ...overflowOrder])
  }
  dragTabId = null
  tabJustDragged = true
  setTimeout(() => { tabJustDragged = false }, 60)
}

function onImportAll(e) {
  const f = e.target.files[0]
  if (f) store.importAll(f)
  e.target.value = ''
}

let _ro = null

function onDocClick(e) {
  if (showMoreMenu.value && moreWrap.value && !moreWrap.value.contains(e.target)) showMoreMenu.value = false
  if (showActMenu.value && actMenu.value && !actMenu.value.contains(e.target)) showActMenu.value = false
}

// Re-observe & ukur ulang tiap header muncul (mis. pindah dari mobile ke desktop)
watch(() => store.onboarded && !isMobile.value, ok => {
  if (!ok) { _ro?.disconnect(); return }
  nextTick(() => {
    measureTabs()
    if (_ro && tabsNav.value) _ro.observe(tabsNav.value)
  })
}, { immediate: true })

// Susunan tab berubah (reorder) → ukur ulang
watch(orderedTabs, () => nextTick(measureTabs))

onMounted(() => {
  window.addEventListener('online', setOnlineStatus)
  window.addEventListener('offline', setOnlineStatus)
  // Deployment landing-only: gak perlu auth/tab/PWA wiring sama sekali
  if (SITE_MODE === 'landing') return

  // Simpan token invite dari URL sebelum OAuth redirect membersihkannya
  const inviteToken = new URLSearchParams(window.location.search).get('invite')
  if (inviteToken) {
    sessionStorage.setItem('pending_invite', inviteToken)
    window.history.replaceState({}, '', window.location.pathname)
  }

  store.initAuth()
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      store.clearSelected()
      showBulk.value = false
      showMoreMenu.value = false
      showActMenu.value = false
      showProfile.value = false
      showInstallGuide.value = false
    }
  })

  // Tutup dropdown header saat klik di luar
  document.addEventListener('click', onDocClick)

  // Hitung ulang overflow tab saat lebar header berubah
  _ro = new ResizeObserver(() => recompute())
  measureTabs()
  document.fonts?.ready.then(() => measureTabs())

  // PWA back button: track tab navigation in browser history
  history.replaceState({ tab: store.activeTab }, '')

  let _fromPop = false
  watch(() => store.activeTab, tab => {
    if (_fromPop) return
    history.pushState({ tab }, '')
  })

  window.addEventListener('popstate', e => {
    const tab = e.state?.tab
    if (tab) {
      _fromPop = true
      store.clearSelected()
      showBulk.value = false
      store.activeTab = tab
      _fromPop = false
    } else {
      history.replaceState({ tab: store.activeTab }, '')
    }
  })

  // Reminder: cek deadline dekat begitu data selesai dimuat, lalu tiap kali
  // app kembali aktif (tab difokus lagi / app dibuka dari background)
  watch(() => store.loading, done => {
    if (!done && store.user) checkReminders(store)
  })
  document.addEventListener('visibilitychange', onReminderVisible)
  window.addEventListener('focus', onReminderFocus)
})

function onReminderVisible() {
  if (document.visibilityState === 'visible') checkReminders(store)
}
function onReminderFocus() { checkReminders(store) }

onBeforeUnmount(() => {
  _ro?.disconnect()
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('visibilitychange', onReminderVisible)
  window.removeEventListener('focus', onReminderFocus)
})
</script>

<style>
.auth-loading {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 42%, #fffaf4 0%, var(--ivory) 65%);
  z-index: 9999;
}

.auth-loading-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.auth-logo-stage {
  position: relative;
  width: 112px;
  height: 112px;
  display: grid;
  place-items: center;
}

.auth-logo-halo {
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(205,159,101,.34) 0%, rgba(179,46,51,.10) 52%, transparent 74%);
  filter: blur(8px);
  animation: haloPulse 2.4s ease-in-out infinite;
}

.auth-logo-ring {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  border: 1.5px dashed rgba(205,159,101,.48);
  animation: ringSpin 12s linear infinite;
}

.auth-logo-float {
  position: relative;
  z-index: 1;
  animation: logoPlayful 2.4s ease-in-out infinite;
  filter: drop-shadow(0 6px 14px rgba(110,21,26,.16));
}

.auth-spark {
  position: absolute;
  color: var(--gold);
  font-size: 13px;
  pointer-events: none;
  animation: sparkTwinkle 2s ease-in-out infinite;
}
.auth-spark.s1 { top: 12px; right: 14px; animation-delay: 0s; }
.auth-spark.s2 { bottom: 16px; left: 14px; font-size: 10px; color: var(--wine); animation-delay: .9s; }

.auth-loading-brand {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--plum);
  letter-spacing: .02em;
  margin-top: 2px;
}

.auth-loading-dots {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 2px 0;
}
.auth-loading-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold);
  animation: dotBounce 1.2s ease-in-out infinite;
}
.auth-loading-dots span:nth-child(2) { background: var(--wine); animation-delay: .18s; }
.auth-loading-dots span:nth-child(3) { background: var(--plum); animation-delay: .36s; }

@keyframes haloPulse {
  0%, 100% { transform: scale(.92); opacity: .65; }
  50%       { transform: scale(1.14); opacity: 1; }
}
@keyframes ringSpin {
  to { transform: rotate(360deg); }
}
@keyframes logoPlayful {
  0%, 100% { transform: translateY(0) scale(1); filter: drop-shadow(0 6px 14px rgba(110,21,26,.14)); }
  50%       { transform: translateY(-6px) scale(1.05); filter: drop-shadow(0 12px 22px rgba(205,159,101,.38)); }
}
@keyframes sparkTwinkle {
  0%, 100% { opacity: .25; transform: scale(.75) rotate(0deg); }
  50%       { opacity: 1; transform: scale(1.2) rotate(18deg); }
}
@keyframes dotBounce {
  0%, 80%, 100% { transform: translateY(0) scale(.85); opacity: .45; }
  40%            { transform: translateY(-5px) scale(1.15); opacity: 1; }
}

.auth-loading-hint {
  font-family: 'Jost', sans-serif;
  font-size: 12.5px;
  color: var(--muted);
  letter-spacing: .01em;
}

.app-user {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: 50%;
  transition: transform .15s;
}
.app-user:hover { transform: scale(1.06); }
.app-user:hover .user-avatar,
.app-user:hover .user-initial { border-color: var(--gold); }

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--line);
}

.user-initial {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--plum);
  color: #fff;
  font-size: .75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid var(--line);
}

.user-signout {
  color: var(--muted);
  transition: color .15s;
}
.user-signout:hover { color: var(--rose); }

.tour-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.tour-trigger:hover {
  border-color: var(--gold) !important;
  color: var(--plum) !important;
}

.install-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-color: var(--gold-soft) !important;
  color: var(--plum) !important;
}
.install-btn:hover {
  background: var(--gold-soft) !important;
  color: var(--plum) !important;
}

.offline-banner {
  position: sticky;
  top: 0;
  z-index: 999;
  background: #fff3cd;
  color: #664d03;
  border-bottom: 1px solid #ffe69c;
  padding: 8px 16px;
  text-align: center;
  font-size: 12.5px;
  font-weight: 500;
}

</style>
