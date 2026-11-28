<template>
  <section class="panel active" id="panel-budget">
    <!-- Hero — pola sama dengan Checklist/Dokumen/Timeline, biar Budget
         terasa satu keluarga. Fokusnya progress pembayaran, bukan tabel. -->
    <div class="bh-hero">
      <div class="bh-hero-title">💰 Budget Pernikahan</div>

      <div class="bh-hero-progress">
        <div class="bh-hero-bar"><div class="bh-hero-fill" :style="{ width: pctPaid + '%' }"></div></div>
        <div class="bh-hero-pct-row">
          <span class="bh-hero-pct">{{ pctPaid }}%</span>
          <span class="bh-hero-pct-lbl">terbayar{{ tTotalBiaya > 0 ? ' dari ' + fmt(tTotalBiaya) : '' }}</span>
        </div>
      </div>

      <div class="bh-hero-stats">
        <div class="bh-hero-stat">
          <div class="bh-hero-stat-val">{{ fmt(tTotalBiaya) }}</div>
          <div class="bh-hero-stat-lbl">Total Biaya</div>
          <div v-if="targetDelta" class="bh-selisih" :class="targetDelta.cls">
            {{ targetDelta.label }}
          </div>
        </div>
        <div class="bh-hero-stat">
          <div class="bh-hero-stat-val">{{ fmt(tDib) }}</div>
          <div class="bh-hero-stat-lbl">Sudah Dibayar</div>
        </div>
        <div class="bh-hero-stat">
          <div class="bh-hero-stat-val" :class="{ rose: tSisaTagihan > 0 }">{{ fmt(tSisaTagihan) }}</div>
          <div class="bh-hero-stat-lbl">Sisa Tagihan</div>
        </div>
      </div>

      <div class="bh-hero-insight" :class="'tone-' + heroInsight.tone">
        <span>{{ heroInsight.icon }}</span>{{ heroInsight.text }}
      </div>
    </div>

    <!-- Controls -->
    <div class="b-controls">
      <div class="b-bar-top">
        <div class="chips view-switch">
          <button class="fchip" :class="{ on: view === 'table' }" @click="view = 'table'">📋 Tabel</button>
          <button class="fchip" :class="{ on: view === 'jadwal' }" @click="view = 'jadwal'">📅 Jadwal</button>
        </div>

        <div class="b-bar-actions">
          <button class="icon-btn solid" @click="addItem">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>Tambah Item
          </button>
          <button class="icon-btn" @click="openIdeas">✨ Ide Pos</button>
          <div class="b-overflow-wrap" ref="overflowWrapRef">
            <button type="button" class="icon-btn b-overflow-btn" aria-label="Menu lainnya" @click="overflowOpen = !overflowOpen">⋮</button>
            <div v-if="overflowOpen" class="b-overflow-menu">
              <button type="button" @click="overflowOpen = false; store.exportBudgetCSV()">📊 Unduh Excel (CSV)</button>
              <button type="button" @click="overflowOpen = false; store.exportTab('budget')">📤 Backup Data (JSON)</button>
              <button type="button" @click="overflowOpen = false; importRef?.click()">📥 Pulihkan Data (JSON)</button>
              <button type="button" @click="overflowOpen = false; store.startTour(BUDGET_STEPS)">🧭 Panduan</button>
            </div>
          </div>
          <input ref="importRef" type="file" accept=".json" hidden @change="onImport">
        </div>
      </div>

      <div v-if="view === 'table'" id="bChips" class="chips b-bar-filters">
        <button v-for="chip in CHIPS" :key="chip.f" class="fchip" :class="{ on: store.bFilter === chip.f }" @click="store.bFilter = chip.f">{{ chip.label }}</button>
      </div>
    </div>

    <!-- Jadwal pembayaran -->
    <BudgetSchedule v-if="view === 'jadwal'" @open="openDetail" />

    <template v-else>
    <!-- Guide card (web saja) -->
    <div v-if="!isMobile" class="card b-guide">
      <div class="b-guide-title">Panduan ringkas</div>
      <dl class="b-guide-list">
        <div><dt>Harga</dt><dd>pakai harga deal (atau estimasi jika belum deal)</dd></div>
        <div><dt>Pembayaran</dt><dd>total termin/DP yang sudah lunas</dd></div>
        <div><dt>Sisa Tagihan</dt><dd>otomatis dihitung (Harga − Sudah Dibayar)</dd></div>
      </dl>
      <div class="b-guide-foot">
        Klik kolom Harga atau ikon <svg style="vertical-align:middle" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg> untuk buka buku pembayaran — catat DP, cicilan, & jatuh tempo.
      </div>
    </div>

    <!-- Mobile: kartu kecil -->
    <MobileBudgetList v-if="isMobile" :rows="visRows" :expanded-ids="expandedIds" @open="openDetail" @toggle-expand="toggleExpand" />

    <!-- Table (PC) -->
    <div v-else class="card b-table-card">
      <div class="b-table-inner">
      <div class="b-head">
        <div class="b-cbx"><input type="checkbox" class="cbx" :checked="allVisSel" :indeterminate.prop="someVisSel && !allVisSel" @change="toggleAll"></div>
        <div>Item</div>
        <div class="b-head-c">Harga</div>
        <div class="b-head-c">Pembayaran</div>
        <div class="b-head-c">Jatuh Tempo</div>
        <div></div>
        <div class="b-actions"></div>
      </div>

      <div v-if="!visRows.length" class="empty">
        <div class="big">Tidak ada item</div>
        <div>{{ store.budget.length ? 'Tidak ada item pada filter ini.' : 'Klik Tambah Item untuk mulai.' }}</div>
      </div>

      <template v-for="b in visRows" :key="b.id">
      <div class="b-row" :class="{ paid: store.bStatus(b).key === 'lunas', sel: store.isSelected(b.id) }" :data-id="b.id">
        <div class="b-cbx cbx-cell"><input type="checkbox" class="cbx rowcbx" :checked="store.isSelected(b.id)" @change="e => store.toggleSelected(b.id, e.target.checked)"></div>
        <div class="b-item">
          <input type="text" :data-bid="b.id" data-f="item" :value="b.item" placeholder="Nama item..." @input="onItemInput($event, b)" @blur="onItemBlur(b)">
          <span v-if="store.budgetOrigin(b)" class="b-origin" :class="store.budgetOrigin(b).cls" :title="store.budgetOrigin(b).tip">{{ store.budgetOrigin(b).label }}</span>
        </div>
        <div class="b-price" @click="openDetail(b.id)" title="Kelola item">
          <template v-if="store.bDisplayPrice(b)">
            <div class="b-price-main">{{ fmt(store.bDisplayPrice(b).value) }}</div>
            <div class="b-price-label" :class="store.bDisplayPrice(b).kind">{{ store.bDisplayPrice(b).label }}</div>
            <div v-if="store.bDisplayPrice(b).kind === 'aktual' && selisihBadge(b)" class="b-selisih" :class="selisihBadge(b).cls">{{ selisihBadge(b).label }}</div>
          </template>
          <div v-else class="b-price-empty">Belum diisi</div>
        </div>
        <div class="b-progress">
          <div class="b-seg-bar">
            <div v-for="(s, i) in rowSegments(b)" :key="i" class="b-seg" :class="s.cls" :style="{ flex: s.amount }"></div>
          </div>
          <div class="b-progress-txt">{{ b.aktual > 0 ? fmt(store.paidTotal(b.id)) + ' dari ' + fmt(b.aktual) : '—' }}</div>
        </div>
        <div class="b-due">
          <span v-if="dueBadge(b)" class="b-due-badge" :class="dueBadge(b).cls">{{ dueBadge(b).label }}</span>
          <span v-else class="b-due-empty">—</span>
        </div>
        <button class="b-expand-btn" :class="{ open: expandedIds.has(b.id) }" @click="toggleExpand(b.id)" :aria-expanded="expandedIds.has(b.id)" :aria-label="expandedIds.has(b.id) ? 'Tutup daftar termin' : 'Lihat daftar termin'">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="b-actions r">
          <button class="act item-action-btn" @click="openDetail(b.id)" title="Detail">
            <svg viewBox="0 0 24 24" fill="none" stroke="#6E151A" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1" stroke-linecap="round"/></svg>
          </button>
          <button v-if="store.budgetOrigin(b)?.managed" class="act del locked item-action-btn" disabled :title="store.budgetOrigin(b)?.tipDel">
            <svg viewBox="0 0 24 24" fill="none" stroke="#D4B0B0" stroke-width="2"><rect x="5" y="10" width="14" height="9" rx="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          </button>
          <button v-else class="act del item-action-btn" @click="store.delBudget(b.id)" title="Hapus">
            <svg viewBox="0 0 24 24" fill="none" stroke="#B32E33" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
          </button>
        </div>
      </div>
      <div v-if="expandedIds.has(b.id)" class="b-termin-panel">
        <div v-if="b.estimasi > 0 || b.aktual > 0 || (b.catatan || '').trim()" class="b-termin-meta">
          <span v-if="b.estimasi > 0">Estimasi: <b>{{ fmt(b.estimasi) }}</b></span>
          <span v-if="b.aktual > 0">Aktual: <b>{{ fmt(b.aktual) }}</b></span>
          <span v-if="(b.catatan || '').trim()" class="b-termin-note">📝 {{ b.catatan }}</span>
        </div>
        <div v-if="!store.itemPayments(b.id).length" class="b-termin-empty">Belum ada jadwal DP atau cicilan.</div>
        <BudgetPaymentTimelineItem
          v-for="p in store.itemPayments(b.id)" :key="p.id"
          :payment="p" :editable="false"
        />
        <button class="b-termin-manage" @click="openDetail(b.id)">Atur DP &amp; pembayaran →</button>
      </div>
      </template>

      <!-- Footer totals -->
      <div v-if="visRows.length" class="b-foot">
        <div class="b-foot-lbl">Total</div>
        <div class="r">{{ fmt(tTotalBiaya) }}</div>
        <div class="b-foot-progress">{{ fmt(tDib) }} dari {{ fmt(tTotalBiaya) }}</div>
        <div class="r">{{ fmt(tSisaTagihan) }}</div>
      </div>
      </div>
    </div>
    </template>

    <BudgetDetailModal :show="detailShow" :item-id="detailId" @close="onDetailClose" />

    <!-- Modal Pilih Ide Pos Budget -->
    <Teleport to="body">
      <div v-if="ideaShow" class="bi-backdrop" @click.self="ideaShow = false">
        <div class="bi-modal" role="dialog" aria-modal="true" aria-label="Pilih Ide Pos Budget">
          <div class="bi-head">
            <div>
              <h3>✨ Pilih Ide Pos Budget</h3>
              <p>Centang pos yang kamu butuhkan saja — pos dari Vendor &amp; Mahar/Seserahan otomatis masuk sendiri.</p>
            </div>
            <button type="button" class="bi-close" @click="ideaShow = false" aria-label="Tutup">×</button>
          </div>
          <div class="bi-grid">
            <button
              v-for="name in BUDGET_IDEAS"
              :key="name"
              type="button"
              class="bi-item"
              :class="{ added: existingBudgetNames.has(name.toLowerCase()), picked: ideaSelected.has(name) }"
              :disabled="existingBudgetNames.has(name.toLowerCase())"
              @click="toggleIdea(name)"
            >
              <span class="bi-chk">
                <template v-if="existingBudgetNames.has(name.toLowerCase()) || ideaSelected.has(name)">✓</template>
              </span>
              <span class="bi-lbl">{{ name }}</span>
              <span v-if="existingBudgetNames.has(name.toLowerCase())" class="bi-tag">Sudah ada</span>
            </button>
          </div>
          <div class="bi-foot">
            <button type="button" class="icon-btn" @click="ideaShow = false">Batal</button>
            <button type="button" class="icon-btn solid" :disabled="!ideaSelected.size || ideaBusy" @click="applyIdeas">
              {{ ideaBusy ? 'Menambahkan…' : `Tambahkan (${ideaSelected.size})` }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import { useWeddingStore } from '../stores/wedding'
import { BUDGET_SEED } from '../data/constants'
import { fmt, fmtDate, daysLeft } from '../utils/index'
import BudgetDetailModal from '../components/modals/BudgetDetailModal.vue'
import BudgetSchedule from '../components/BudgetSchedule.vue'
import BudgetPaymentTimelineItem from '../components/BudgetPaymentTimelineItem.vue'
import { useIsMobile } from '../mobile layout/useIsMobile'
import MobileBudgetList from '../mobile layout/MobileBudgetList.vue'

const store       = useWeddingStore()
const importRef   = ref(null)
const detailShow  = ref(false)
const detailId    = ref(null)
const newItemId   = ref(null)
const isMobile    = useIsMobile()
const detailIsNew = ref(false)
const view        = ref('table')
const expandedIds = ref(new Set())
const overflowOpen    = ref(false)
const overflowWrapRef = ref(null)

function onDocClick(e) {
  if (overflowOpen.value && !overflowWrapRef.value?.contains(e.target)) {
    overflowOpen.value = false
  }
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

// Quick Add FAB (mobile) memicu ini lewat nonce, tanpa mengubah tombol "Tambah" lama
watch(() => store.quickAddNonce, () => {
  if (store.quickAddTarget === 'budget') addItem()
})

const BUDGET_STEPS = computed(() => [
  {
    selector: '#panel-budget .bh-hero',
    icon: '💰',
    title: 'Ringkasan Anggaran',
    desc: 'Progress pembayaran plus tiga angka utama: Total Biaya (pakai Harga Deal atau Perkiraan), Sudah Dibayar, dan Sisa Tagihan. Baris insight di bawahnya menunjukkan jadwal bayar terdekat.',
  },
  {
    selector: '#panel-budget #bChips',
    icon: '🏷️',
    title: 'Filter Status',
    desc: 'Saring item berdasarkan status pembayaran — Semua, Belum Bayar, Sebagian (DP), atau Lunas. Berguna untuk fokus ke item yang masih perlu dilunasi.',
  },
  {
    selector: '#panel-budget .controls button.icon-btn.solid',
    icon: '➕',
    title: 'Tambah Item',
    desc: 'Tambahkan pos pengeluaran baru secara manual. Isi nama, perkiraan atau harga deal, lalu atur jadwal DP & cicilannya.',
  },
  {
    selector: '#panel-budget .b-guide',
    icon: '📖',
    title: 'Panduan Ringkas',
    desc: 'Penjelasan singkat tiap kolom — Harga: pakai Harga Deal atau Perkiraan jika belum deal. Pembayaran: total DP/cicilan yang sudah lunas. Sisa Tagihan dihitung otomatis.',
  },
  {
    selector: isMobile.value ? '.mb-card' : '.b-row',
    icon: '📋',
    title: isMobile.value ? 'Kartu Item' : 'Baris Item',
    desc: isMobile.value
      ? 'Setiap kartu menampilkan nama, status, harga, sisa tagihan, dan jatuh tempo. Ketuk untuk buka detail lengkap dan edit semua kolom.'
      : 'Edit nama langsung di baris. Klik kolom Harga atau Pembayaran untuk buka detail & catat DP/cicilan. Panah di kanan bisa dibuka buat mengintip jadwal bayar.',
  },
  {
    selector: isMobile.value ? '.mb-origin' : '.b-origin',
    icon: '🔖',
    title: 'Label Asal Item',
    desc: 'Badge kecil yang menandai dari mana item ini berasal — dari tab Vendor, dari tab Mahar & Seserahan, atau pos manual. Item dari tab lain dikelola di sumber asalnya.',
  },
  {
    selector: isMobile.value ? '.mb-status' : '.b-progress',
    icon: '💳',
    title: 'Progress Pembayaran',
    desc: 'Bar bersegmen menunjukkan tiap jadwal bayar — hijau (lunas), kuning (akan datang), merah (telat). Dihitung otomatis dari catatan pembayaran.',
  },
  {
    selector: '.b-actions .act',
    icon: 'ℹ️',
    title: 'Catatan Pembayaran',
    desc: 'Klik ikon ini untuk membuka detail item — catat DP, cicilan, pelunasan, tanggal, siapa yang bayar, dan tandai lunas satu per satu.',
  },
])

const CHIPS = [
  { f: 'all',    label: 'Semua' },
  { f: 'kosong', label: 'Belum Diisi' },
  { f: 'belum',  label: 'Belum Bayar' },
  { f: 'dp',     label: 'Sebagian (DP)' },
  { f: 'lunas',  label: 'Lunas' },
]

function selisihBadge(b) {
  // Dua-duanya harus keisi — kalau aktual masih 0, "selisih"-nya bukan
  // hemat beneran, itu cuma estimasi yang belum direalisasi.
  if (!b.estimasi || !b.aktual) return null
  const d = store.bSelisih(b)
  if (d === 0) return null
  return d > 0
    ? { label: `Hemat ${fmt(d)}`, cls: 'hemat' }
    : { label: `Lebih ${fmt(-d)}`, cls: 'lebih' }
}

// Progress bar tersegmen: satu segmen per termin, warna dari statusnya.
// Sisa yang belum ada termin sama sekali dapat segmen netral, biar
// kelihatan "ada duit yang belum direncanakan" — bukan seolah lunas.
function rowSegments(b) {
  const total = b.aktual || 0
  if (total <= 0) return [{ amount: 1, cls: 'seg-empty' }]
  const segs = store.itemPayments(b.id)
    .filter(p => (p.amount || 0) > 0)
    .map(p => {
      let cls = 'seg-neutral'
      if (p.paid) cls = 'seg-paid'
      else if (p.dueDate) {
        const d = daysLeft(p.dueDate)
        cls = d < 0 ? 'seg-overdue' : (d <= 7 ? 'seg-soon' : 'seg-neutral')
      }
      return { amount: p.amount, cls }
    })
  const planned = segs.reduce((s, x) => s + x.amount, 0)
  const remainder = total - planned
  if (remainder > 0.5) segs.push({ amount: remainder, cls: 'seg-neutral' })
  return segs.length ? segs : [{ amount: 1, cls: 'seg-empty' }]
}

function dueBadge(b) {
  if ((b.aktual || 0) <= 0) return null
  if (store.bSisa(b) <= 0) return { label: 'Lunas', cls: 'due-paid' }
  const due = store.nextDue(b.id)
  if (!due) return { label: 'Belum dijadwalkan', cls: 'due-none' }
  const d = daysLeft(due)
  if (d < 0) return { label: `Telat ${-d} hari`, cls: 'due-overdue' }
  if (d === 0) return { label: 'Hari ini', cls: 'due-soon' }
  if (d <= 7) return { label: `${d} hari lagi`, cls: 'due-soon' }
  return { label: fmtDate(due), cls: 'due-later' }
}

function toggleExpand(id) {
  const s = new Set(expandedIds.value)
  s.has(id) ? s.delete(id) : s.add(id)
  expandedIds.value = s
}

const tAkt = computed(() => store.budget.reduce((s, b) => s + (b.aktual || 0), 0))
const tDib = computed(() => store.budget.reduce((s, b) => s + (b.dibayar || 0), 0))
const tSis = computed(() => store.budget.reduce((s, b) => s + store.bSisa(b), 0))
const tTotalBiaya = computed(() =>
  store.budget.reduce((s, b) => s + (b.aktual > 0 ? b.aktual : (b.estimasi || 0)), 0)
)
const tSisaTagihan = computed(() => Math.max(0, tTotalBiaya.value - tDib.value))
const pctPaid = computed(() => tTotalBiaya.value ? Math.round(tDib.value / tTotalBiaya.value * 100) : 0)
const targetDelta = computed(() => {
  const tgt = store.targetBudget || 0
  if (!tgt || !tTotalBiaya.value) return null
  const diff = tgt - tTotalBiaya.value
  return diff >= 0
    ? { label: `Target ${fmt(tgt)} · Hemat ${fmt(diff)}`, cls: 'hemat' }
    : { label: `Target ${fmt(tgt)} · Lebih ${fmt(-diff)}`, cls: 'lebih' }
})

// ── Insight hero: kondisi pembayaran yang paling butuh perhatian ──────
const overdueCount = computed(() =>
  store.payments.filter(p => !p.paid && p.dueDate && daysLeft(p.dueDate) < 0).length
)
// Termin belum-lunas terdekat di seluruh item (yang belum lewat).
const nearestDue = computed(() => {
  const open = store.payments
    .filter(p => !p.paid && p.dueDate && daysLeft(p.dueDate) >= 0)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  const p = open[0]
  if (!p) return null
  const b = store.budget.find(x => x.id === p.budgetItemId)
  return { item: (b?.item || '').trim() || 'Item budget', date: p.dueDate, amount: p.amount || 0 }
})

const heroInsight = computed(() => {
  if (overdueCount.value > 0) {
    return { icon: '🔴', tone: 'bad', text: `${overdueCount.value} pembayaran melewati jatuh tempo — cek tampilan Jadwal untuk melihat rinciannya.` }
  }
  if (tAkt.value > 0 && tSis.value <= 0) {
    return { icon: '🎉', tone: 'good', text: 'Semua tagihan sudah lunas. Kerja bagus!' }
  }
  if (nearestDue.value) {
    const d = daysLeft(nearestDue.value.date)
    const kapan = d === 0 ? 'hari ini' : d === 1 ? 'besok' : `${d} hari lagi`
    return {
      icon: '💰', tone: d <= 7 ? 'warn' : 'info',
      text: `Pembayaran terdekat: ${nearestDue.value.item} — ${kapan}${nearestDue.value.amount ? ` (${fmt(nearestDue.value.amount)})` : ''}.`,
    }
  }
  if (tSis.value > 0) {
    return { icon: '🗓️', tone: 'info', text: `Masih ada ${fmt(tSis.value)} yang belum diatur tanggal bayarnya — ketuk item untuk jadwalkan DP atau pelunasan.` }
  }
  return { icon: '💰', tone: 'info', text: 'Isi harga item untuk mulai melacak pembayaranmu.' }
})

// Urutan tampil: Vendor > Mahar & Seserahan > manual (nggak ada origin) >
// Template paling bawah. Pengurutan cuma buat tampilan (visRows), array
// asli store.budget nggak diubah — jadi nggak perlu persist apa-apa.
const ORIGIN_RANK = { 'bo-vendor': 0, 'bo-gift': 1, 'bo-tpl': 4 }
function originRank(b) {
  const cls = store.budgetOrigin(b)?.cls
  return cls != null ? (ORIGIN_RANK[cls] ?? 3) : 3
}

const visRows = computed(() =>
  store.budget
    .filter(b => store.bFilter === 'all' || store.bStatus(b).key === store.bFilter)
    .sort((a, b) => originRank(a) - originRank(b))
)

const allVisSel  = computed(() => visRows.value.length > 0 && visRows.value.every(b => store.isSelected(b.id)))
const someVisSel = computed(() => visRows.value.some(b => store.isSelected(b.id)))

function toggleAll(e) {
  visRows.value.forEach(b => store.toggleSelected(b.id, e.target.checked))
}

async function addItem() {
  const id = await store.addBudgetItem()
  if (!id) return
  newItemId.value = id
  detailIsNew.value = true
  openDetail(id)
}

function onItemInput(e, b) {
  b.item = e.target.value
  store.saveB()
}

function onItemBlur(b) {
  if (!b.item?.trim()) store.removeBudgetEmptyItem(b.id)
}

function openDetail(id) {
  detailId.value = id
  detailShow.value = true
}

function onDetailClose() {
  detailShow.value = false
  // kalau item baru ditutup tanpa diisi nama, buang
  if (detailIsNew.value) {
    store.removeBudgetEmptyItem(detailId.value)
    detailIsNew.value = false
  }
}

function onImport(e) {
  const f = e.target.files[0]
  if (f) store.importTab('budget', f)
  e.target.value = ''
}

// ── Ide Pos Budget modal ──
const BUDGET_IDEAS = BUDGET_SEED.map(x => x.item)
const ideaShow = ref(false)
const ideaBusy = ref(false)
const ideaSelected = ref(new Set())
const existingBudgetNames = computed(() =>
  new Set(store.budget.map(b => (b.item || '').trim().toLowerCase()).filter(Boolean))
)
function openIdeas() {
  ideaSelected.value = new Set()
  ideaShow.value = true
}
function toggleIdea(name) {
  const s = new Set(ideaSelected.value)
  s.has(name) ? s.delete(name) : s.add(name)
  ideaSelected.value = s
}
async function applyIdeas() {
  if (!ideaSelected.value.size || ideaBusy.value) return
  ideaBusy.value = true
  try {
    await store.addBudgetItems([...ideaSelected.value])
    ideaShow.value = false
  } finally {
    ideaBusy.value = false
  }
}
</script>

<style scoped>
/* ── Hero — pola visual sama dengan ch-hero (Checklist) / ah-hero
   (Dokumen), gradasi gold buat nuansa "uang". ── */
.bh-hero {
  position: relative;
  background: linear-gradient(135deg, var(--paper) 55%, var(--gold-soft) 160%);
  border: 1px solid var(--line);
  border-radius: 24px;
  padding: 24px 24px 20px;
  margin-bottom: 16px;
  box-shadow: 0 1px 3px rgba(36, 8, 8, .05), 0 14px 34px rgba(36, 8, 8, .07);
}
.bh-hero-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 21px;
  font-weight: 600;
  color: var(--plum);
  margin-bottom: 18px;
}
.bh-hero-progress { margin-bottom: 18px; }
.bh-hero-bar { height: 9px; background: var(--ivory); border-radius: 100px; overflow: hidden; margin-bottom: 8px; }
.bh-hero-fill { height: 100%; background: linear-gradient(90deg, #E5C99A, #CD9F65); border-radius: 100px; transition: width .5s cubic-bezier(.22,1,.36,1); }
.bh-hero-pct-row { display: flex; align-items: baseline; gap: 7px; }
.bh-hero-pct { font-family: 'Jost', sans-serif; font-size: 15px; font-weight: 700; color: var(--ink); }
.bh-hero-pct-lbl { font-size: 12.5px; color: var(--muted); }

.bh-hero-stats {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  margin-bottom: 16px;
}
.bh-hero-stat { flex: 1; min-width: 130px; }
.bh-hero-stat-val {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(18px, 2.2vw, 24px);
  font-weight: 600;
  color: var(--plum);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.bh-hero-stat-val.rose { color: var(--rose); }
.bh-hero-stat-lbl { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; margin-top: 3px; }
.bh-selisih {
  display: inline-block;
  margin-top: 5px;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 100px;
}
.bh-selisih.hemat { color: #2b5010; background: #EAF3DE; }
.bh-selisih.lebih { color: #7a1a1a; background: var(--rose-soft); }

.bh-hero-insight {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  padding: 11px 14px;
  border-radius: 12px;
}
.bh-hero-insight.tone-info { background: var(--gold-soft); color: #6b4f1f; }
.bh-hero-insight.tone-warn { background: var(--gold-soft); color: #7a5c28; }
.bh-hero-insight.tone-good { background: #EAF3DE; color: #2b5010; }
.bh-hero-insight.tone-bad  { background: var(--rose-soft); color: #7a1a1a; }

@media (max-width: 680px) {
  .bh-hero { padding: 20px 18px 16px; border-radius: 20px; }
  .bh-hero-stats { gap: 12px; }
  .bh-hero-stat { flex: 1 1 40%; min-width: 120px; }
}

.b-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 14px;
}
.b-bar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.b-bar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
}
.b-bar-actions .icon-btn { white-space: nowrap; }
.b-bar-filters {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
@media (max-width: 680px) {
  .b-bar-filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .b-bar-filters::-webkit-scrollbar { display: none; }
  .b-bar-filters .fchip { flex: 0 0 auto; white-space: nowrap; }
}
.b-overflow-wrap { position: relative; }
.b-overflow-btn { padding: 10px 14px; font-weight: 700; font-size: 15px; line-height: 1; }
.b-overflow-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  min-width: 175px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  padding: 6px;
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.b-overflow-menu button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
  padding: 9px 11px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--ink);
  font-family: 'Jost', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
}
.b-overflow-menu button:hover { background: var(--ivory); color: var(--plum); }

.view-switch { padding-right: 10px; border-right: 1px solid var(--line); }
.b-head-c { text-align: center; }

/* margin negatif = padding: hover box kelihatan "empuk" tanpa nggeser
   posisi teks dari tepi kolom aslinya — biar tetap presisi sejajar
   sama header "Harga" yang nggak punya padding tambahan. */
.b-price { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; cursor: pointer; padding: 7px 9px; margin: -7px -9px; border-radius: 8px; border: 1.5px solid transparent; transition: .15s; }
.b-price:hover { background: var(--ivory); border-color: var(--line); }
.b-price-main { font-weight: 600; font-size: 14px; color: var(--ink); font-variant-numeric: tabular-nums; }
.b-price-empty { font-size: 13px; color: var(--muted); font-style: italic; }
.b-price-label { font-size: 10px; text-transform: uppercase; letter-spacing: .04em; color: var(--muted); }
.b-price-label.estimasi { color: #8a6d2f; font-style: italic; }

.b-progress { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.b-seg-bar { display: flex; gap: 2px; height: 6px; border-radius: 20px; overflow: hidden; }
.b-seg { flex: 1; }
.seg-paid    { background: var(--green); }
.seg-soon    { background: #CD9F65; }
.seg-overdue { background: var(--rose); }
.seg-neutral { background: var(--line); }
.seg-empty   { background: var(--ivory); }
.b-progress-txt { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }

.b-due { display: flex; justify-content: flex-end; }
.b-due-badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 20px; white-space: nowrap; }
.due-overdue { color: #7a1a1a; background: var(--rose-soft); }
.due-soon    { color: #7a5c28; background: var(--gold-soft); }
.due-paid    { color: #2b5010; background: #EAF3DE; }
.due-later   { color: var(--muted); font-weight: 500; }
.due-none    { color: var(--muted); font-weight: 500; font-style: italic; }
.b-due-empty { color: var(--muted); }

.b-expand-btn {
  flex: none; width: 28px; height: 28px; border: none; background: transparent;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  color: var(--muted); border-radius: 6px; transition: background .15s, color .15s;
}
.b-expand-btn:hover { background: var(--ivory); color: var(--plum); }
.b-expand-btn svg { transition: transform .15s; }
.b-expand-btn.open svg { transform: rotate(180deg); }

.b-termin-panel { padding: 6px 20px 14px 58px; background: var(--ivory); border-bottom: 1px solid var(--line); display: flex; flex-direction: column; }
.b-termin-meta { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12px; color: var(--cacao); padding: 4px 0 8px; border-bottom: 1px dashed var(--line); margin-bottom: 4px; }
.b-termin-meta b { color: var(--plum); font-weight: 600; }
.b-termin-note { color: var(--muted); font-style: italic; }
.b-termin-empty { font-size: 12.5px; color: var(--muted); font-style: italic; padding: 4px 0; }
.b-termin-manage { align-self: flex-start; margin-top: 6px; font-size: 12px; font-weight: 600; color: var(--plum); background: none; border: none; cursor: pointer; padding: 2px 0; }
.b-termin-manage:hover { text-decoration: underline; }

.b-foot-progress { font-size: 13px; font-weight: 600; color: var(--plum); }

/* ── Modal Ide Pos Budget ── */
.bi-backdrop {
  position: fixed; inset: 0; z-index: 900;
  background: rgba(36, 8, 8, 0.45);
  backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  padding: 16px;
}
.bi-modal {
  width: 100%; max-width: 560px; max-height: 85svh;
  background: var(--paper); border: 1px solid var(--line);
  border-radius: 20px; box-shadow: var(--shadow);
  display: flex; flex-direction: column; overflow: hidden;
}
.bi-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  padding: 18px 20px 14px; border-bottom: 1px solid var(--line);
}
.bi-head h3 { font-family: 'Cormorant Garamond', serif; font-size: 20px; font-weight: 700; color: var(--plum); margin: 0; }
.bi-head p { font-size: 12.5px; color: var(--muted); margin: 4px 0 0; line-height: 1.45; }
.bi-close {
  width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--line);
  background: var(--ivory); color: var(--plum); font-size: 18px; line-height: 1;
  cursor: pointer; flex: none;
}
.bi-grid {
  padding: 14px 20px; overflow-y: auto;
  display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 8px;
}
.bi-item {
  display: flex; align-items: center; gap: 8px; text-align: left;
  padding: 9px 11px; border-radius: 12px; border: 1.5px solid var(--line);
  background: var(--paper); color: var(--ink); font-family: 'Jost', sans-serif;
  font-size: 12.5px; font-weight: 500; cursor: pointer; transition: .15s;
}
.bi-item:hover:not(:disabled) { border-color: var(--gold); background: var(--ivory); }
.bi-item.picked { border-color: var(--plum); background: var(--rose-soft); color: var(--plum); font-weight: 600; }
.bi-item.added { opacity: .55; cursor: default; background: var(--ivory); }
.bi-chk {
  width: 17px; height: 17px; border-radius: 5px; border: 1.5px solid var(--line);
  background: #fff; display: grid; place-items: center; font-size: 11px; font-weight: 700; flex: none;
}
.bi-item.picked .bi-chk { background: var(--plum); border-color: var(--plum); color: #fff; }
.bi-item.added .bi-chk { background: var(--gold); border-color: var(--gold); color: #fff; }
.bi-lbl { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bi-tag { font-size: 9.5px; color: var(--muted); flex: none; }
.bi-foot {
  display: flex; justify-content: flex-end; gap: 10px;
  padding: 12px 20px; border-top: 1px solid var(--line); background: var(--ivory);
}
</style>
