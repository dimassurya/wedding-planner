<template>
  <section class="panel active" id="panel-rundown">
    <!-- Hero -->
    <div class="rd-hero">
      <div class="rd-hero-head">
        <div>
          <div class="rd-hero-title">⏱ Rundown Acara Hari H</div>
          <div class="rd-hero-sub">Susunan jam-ke-jam untuk pasangan, WO, MC, dan keluarga — sinkron realtime antar perangkat.</div>
        </div>
        <div v-if="store.rundown.length" class="rd-hero-actions">
          <button type="button" class="rd-pdf-btn" @click="onExportPDF">📄 Export PDF</button>
          <button type="button" class="rd-wa-btn" @click="copyWhatsApp">📲 Salin untuk WhatsApp</button>
        </div>
      </div>

      <div class="rd-hero-progress">
        <div class="rd-hero-bar"><div class="rd-hero-bar-fill" :style="{ width: pct + '%' }"></div></div>
        <div class="rd-hero-pct-row">
          <span class="rd-hero-pct">{{ pct }}%</span>
          <span class="rd-hero-pct-lbl">kegiatan selesai berlangsung</span>
        </div>
      </div>

      <div class="rd-hero-stats">
        <div class="rd-hero-stat">
          <div class="rd-hero-stat-val">{{ store.rundown.length }}</div>
          <div class="rd-hero-stat-lbl">Total Kegiatan</div>
        </div>
        <div class="rd-hero-stat">
          <div class="rd-hero-stat-val">{{ sessionList.length }}</div>
          <div class="rd-hero-stat-lbl">Sesi Acara</div>
        </div>
        <div class="rd-hero-stat">
          <div class="rd-hero-stat-val">{{ timeSpanText }}</div>
          <div class="rd-hero-stat-lbl">Rentang Jam</div>
        </div>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="controls" :class="{ sticky: !isMobile }" ref="toolbarRef">
      <div class="rd-search-wrap">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35" stroke-linecap="round"/></svg>
        <input v-model="searchQ" type="text" class="rd-search" placeholder="Cari kegiatan, PIC, atau lokasi...">
        <button v-if="searchQ" type="button" class="rd-search-clr" @click="searchQ = ''" aria-label="Hapus pencarian">×</button>
      </div>

      <div class="chips">
        <button class="fchip" :class="{ on: sesiFilter === 'all' }" @click="sesiFilter = 'all'">Semua</button>
        <button v-for="s in sessionList" :key="s" class="fchip" :class="{ on: sesiFilter === s }" @click="sesiFilter = s">{{ s }}</button>
      </div>

      <button class="icon-btn solid" @click="openAdd">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>Tambah Acara
      </button>

      <input ref="importRef" type="file" accept=".json" hidden @change="onImport">
      <div class="tab-overflow-wrap" ref="overflowWrapRef">
        <button type="button" class="tab-overflow-btn" aria-label="Menu lainnya" @click="overflowOpen = !overflowOpen">⋮</button>
        <div v-if="overflowOpen" class="tab-overflow-menu">
          <button type="button" @click="overflowOpen = false; store.seedRundownTemplate()">✨ Pakai Template Akad &amp; Resepsi</button>
          <button v-if="store.rundown.length" type="button" @click="overflowOpen = false; onExportPDF()">📄 Export PDF</button>
          <button v-if="store.rundown.length" type="button" @click="overflowOpen = false; copyWhatsApp()">📲 Salin untuk WhatsApp</button>
          <button type="button" @click="overflowOpen = false; store.exportTab('rundown')">📤 Backup Data (JSON)</button>
          <button type="button" @click="overflowOpen = false; importRef?.click()">📥 Pulihkan Data (JSON)</button>
          <button type="button" @click="overflowOpen = false; store.startTour(RUNDOWN_STEPS)">🧭 Panduan</button>
        </div>
      </div>
    </div>

    <!-- Mobile View -->
    <MobileRundownList
      v-if="isMobile"
      :groups="groupedRows"
      :has-items="store.rundown.length > 0"
      @edit="openEdit"
      @toggle="onToggle"
      @add="openAdd"
      @seed="store.seedRundownTemplate()"
    />

    <!-- Desktop View -->
    <div v-else class="rd-desktop">
      <div v-if="!groupedRows.length" class="card rd-empty">
        <div class="rd-empty-ico">⏱</div>
        <div class="rd-empty-big">{{ store.rundown.length ? 'Tidak ada kegiatan yang cocok' : 'Belum ada rundown acara' }}</div>
        <div class="rd-empty-sub">{{ store.rundown.length ? 'Coba ubah filter sesi atau kata pencarian.' : 'Mulai cepat dengan template Akad & Resepsi atau tambah kegiatan satu per satu.' }}</div>
        <div class="rd-empty-actions">
          <button v-if="!store.rundown.length" class="icon-btn" @click="store.seedRundownTemplate()">✨ Pakai Template Akad &amp; Resepsi</button>
          <button class="icon-btn solid" @click="openAdd">＋ Tambah Acara</button>
        </div>
      </div>

      <div v-for="g in groupedRows" :key="g.sesi" class="card rd-group-card">
        <div class="rd-group-head">
          <div class="rd-group-title">{{ g.sesi }}</div>
          <div class="rd-group-meta">
            <span>{{ g.items.filter(i => i.selesai).length }}/{{ g.items.length }} selesai</span>
            <button type="button" class="rd-group-add" @click="openAddWithSession(g.sesi)">＋ Tambah di sesi ini</button>
          </div>
        </div>

        <div class="rd-rows">
          <div v-for="r in g.items" :key="r.id" class="rd-row" :class="{ done: r.selesai }" @click="openEdit(r.id)">
            <div class="rd-toggle" @click.stop>
              <SwitchToggle :model-value="!!r.selesai" title="Sudah berlangsung?" @update:model-value="val => onToggle(r, val)" />
            </div>

            <div class="rd-time-col">
              <span v-if="r.jamMulai || r.jamSelesai" class="rd-time-pill">
                {{ r.jamMulai || '—' }}<template v-if="r.jamSelesai"> – {{ r.jamSelesai }}</template>
              </span>
              <span v-else class="rd-time-empty">Belum ada jam</span>
            </div>

            <div class="rd-main">
              <div class="rd-kegiatan">{{ r.kegiatan || 'Tanpa nama kegiatan' }}</div>
              <div v-if="r.catatan" class="rd-catatan">📝 {{ r.catatan }}</div>
              <div v-if="r.updatedBy" class="rd-by">Diubah oleh {{ r.updatedBy }}</div>
            </div>

            <div class="rd-tags">
              <span v-if="r.pic" class="rd-tag">👤 {{ r.pic }}</span>
              <span v-if="r.lokasi" class="rd-tag">📍 {{ r.lokasi }}</span>
            </div>

            <div class="rd-actions" @click.stop>
              <button class="act item-action-btn" @click="openEdit(r.id)" title="Edit">
                <svg viewBox="0 0 24 24" fill="none" stroke="#6E151A" stroke-width="2"><path d="M11 4H4v16h16v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>
              </button>
              <button class="act del item-action-btn" @click="store.delRundown(r.id)" title="Hapus">
                <svg viewBox="0 0 24 24" fill="none" stroke="#B32E33" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <RundownModal :show="modalShow" :edit-id="editId" :default-sesi="defaultSesi" @close="modalShow = false" />
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useWeddingStore } from '../stores/wedding'
import { RUNDOWN_SESSIONS } from '../data/constants'
import { exportRundownPDF } from '../utils/index'
import { useIsMobile } from '../mobile layout/useIsMobile'
import { useStickyThead } from '../composables/useStickyThead'
import SwitchToggle from '../components/SwitchToggle.vue'
import MobileRundownList from '../mobile layout/MobileRundownList.vue'
import RundownModal from '../components/modals/RundownModal.vue'

const store = useWeddingStore()
const isMobile = useIsMobile()
const { toolbarRef } = useStickyThead()

const importRef       = ref(null)
const overflowOpen    = ref(false)
const overflowWrapRef = ref(null)
const sesiFilter      = ref('all')
const searchQ         = ref('')
const modalShow       = ref(false)
const editId          = ref(null)
const defaultSesi     = ref('Akad Nikah')

const RUNDOWN_STEPS = [
  {
    selector: '#panel-rundown .rd-hero',
    icon: '⏱',
    title: 'Rundown Hari H',
    desc: 'Susunan acara jam-ke-jam di hari pernikahan. Kamu dan pasangan bisa mengedit bareng secara realtime.',
  },
  {
    selector: '#panel-rundown .controls',
    icon: '✨',
    title: 'Template & Filter Sesi',
    desc: 'Filter berdasarkan sesi acara, atau klik menu ⋮ untuk memakai template Akad & Resepsi siap pakai.',
  },
  {
    selector: '#panel-rundown .rd-wa-btn',
    icon: '📲',
    title: 'Salin untuk WhatsApp',
    desc: 'Bagikan susunan acara ke grup WhatsApp WO, MC, atau keluarga hanya dengan 1 klik.',
  },
]

function onDocClick(e) { if (overflowOpen.value && !overflowWrapRef.value?.contains(e.target)) overflowOpen.value = false }
function onDocKey(e) { if (e.key === 'Escape') overflowOpen.value = false }
onMounted(() => { document.addEventListener('click', onDocClick); document.addEventListener('keydown', onDocKey) })
onBeforeUnmount(() => { document.removeEventListener('click', onDocClick); document.removeEventListener('keydown', onDocKey) })

watch(() => store.quickAddNonce, () => {
  if (store.activeTab === 'rundown') openAdd()
})

const sessionList = computed(() => {
  const fromData = store.rundown.map(r => r.sesi).filter(Boolean)
  const ordered = RUNDOWN_SESSIONS.filter(s => fromData.includes(s))
  const custom = [...new Set(fromData)].filter(s => !RUNDOWN_SESSIONS.includes(s))
  return [...ordered, ...custom]
})

const doneCount = computed(() => store.rundown.filter(r => r.selesai).length)
const pct = computed(() => store.rundown.length ? Math.round(doneCount.value / store.rundown.length * 100) : 0)

const timeSpanText = computed(() => {
  const starts = store.rundown.map(r => r.jamMulai).filter(Boolean).sort()
  const ends   = store.rundown.map(r => r.jamSelesai || r.jamMulai).filter(Boolean).sort()
  if (!starts.length) return '—'
  const first = starts[0]
  const last  = ends[ends.length - 1]
  return first === last ? first : `${first} – ${last}`
})

const filteredRows = computed(() => {
  const q = searchQ.value.trim().toLowerCase()
  return store.rundown
    .filter(r => sesiFilter.value === 'all' || r.sesi === sesiFilter.value)
    .filter(r => !q || `${r.kegiatan || ''} ${r.pic || ''} ${r.lokasi || ''} ${r.catatan || ''} ${r.sesi || ''}`.toLowerCase().includes(q))
    .slice()
    .sort((a, b) => {
      const ja = a.jamMulai || '99:99', jb = b.jamMulai || '99:99'
      if (ja !== jb) return ja.localeCompare(jb)
      return (a.position || 0) - (b.position || 0) || (a.id || 0) - (b.id || 0)
    })
})

const groupedRows = computed(() => {
  const map = new Map()
  for (const r of filteredRows.value) {
    const s = r.sesi || 'Lainnya'
    if (!map.has(s)) map.set(s, [])
    map.get(s).push(r)
  }
  const orderedKeys = [...RUNDOWN_SESSIONS, ...[...map.keys()].filter(k => !RUNDOWN_SESSIONS.includes(k))]
  return orderedKeys.filter(k => map.has(k)).map(sesi => ({ sesi, items: map.get(sesi) }))
})

function openAdd() {
  editId.value = null
  defaultSesi.value = sesiFilter.value !== 'all' ? sesiFilter.value : 'Akad Nikah'
  modalShow.value = true
}
function openAddWithSession(sesi) {
  editId.value = null
  defaultSesi.value = sesi
  modalShow.value = true
}
function openEdit(id) {
  editId.value = id
  modalShow.value = true
}
function onToggle(r, val) {
  r.selesai = val
  r.updatedBy = store.currentUserName
  store.saveRundown()
}
function onImport(e) {
  const f = e.target.files?.[0]
  if (f) store.importTab('rundown', f)
  e.target.value = ''
}

function onExportPDF() {
  if (!groupedRows.value.length) return
  const venue = store.vendors.find(v => v.category === 'venue' && v.jadi)?.nama || ''
  exportRundownPDF({ groups: groupedRows.value, couple: store.couple, venueName: venue })
}

async function copyWhatsApp() {
  if (!groupedRows.value.length) return
  const lines = ['*RUNDOWN ACARA PERNIKAHAN*']
  for (const g of groupedRows.value) {
    lines.push('', `*— ${g.sesi.toUpperCase()} —*`)
    for (const r of g.items) {
      const jam = r.jamMulai ? `${r.jamMulai}${r.jamSelesai ? '–' + r.jamSelesai : ''}` : 'TBD'
      const extra = [r.pic ? `PIC: ${r.pic}` : '', r.lokasi || ''].filter(Boolean).join(' · ')
      lines.push(`• *${jam}* | ${r.kegiatan}${extra ? ` (${extra})` : ''}`)
      if (r.catatan) lines.push(`  _${r.catatan}_`)
    }
  }
  try {
    await navigator.clipboard.writeText(lines.join('\n'))
    store.toast('Rundown disalin, siap tempel ke WhatsApp')
  } catch (_) {
    store.toast('Gagal menyalin ke clipboard')
  }
}
</script>

<style scoped>
.rd-hero {
  background: linear-gradient(135deg, var(--paper) 55%, var(--gold-soft) 160%);
  border: 1px solid var(--line);
  border-radius: 24px;
  padding: 24px 24px 20px;
  margin-bottom: 16px;
  box-shadow: 0 1px 3px rgba(36,8,8,.05), 0 14px 34px rgba(36,8,8,.07);
}
.rd-hero-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
.rd-hero-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 700; color: var(--plum); }
.rd-hero-sub { font-size: 12.5px; color: var(--muted); margin-top: 3px; }
.rd-hero-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.rd-pdf-btn {
  padding: 8px 14px; border-radius: 100px; border: 1px solid var(--line);
  background: var(--paper); color: var(--plum); font-family: 'Jost', sans-serif;
  font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; transition: .15s;
}
.rd-pdf-btn:hover { background: var(--gold-soft); border-color: var(--gold); }
.rd-wa-btn {
  padding: 8px 14px; border-radius: 100px; border: 1px solid #25D366;
  background: #EAF9EF; color: #166534; font-family: 'Jost', sans-serif;
  font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; transition: .15s;
}
.rd-wa-btn:hover { background: #25D366; color: #fff; }

.rd-hero-progress { margin-bottom: 16px; }
.rd-hero-bar { height: 9px; background: var(--ivory); border-radius: 100px; overflow: hidden; margin-bottom: 8px; }
.rd-hero-bar-fill { height: 100%; background: linear-gradient(90deg, #E5C99A, #CD9F65); border-radius: 100px; transition: width .5s cubic-bezier(.22,1,.36,1); }
.rd-hero-pct-row { display: flex; align-items: baseline; gap: 7px; }
.rd-hero-pct { font-size: 15px; font-weight: 700; color: var(--ink); }
.rd-hero-pct-lbl { font-size: 12.5px; color: var(--muted); }

.rd-hero-stats { display: flex; gap: 20px; flex-wrap: wrap; padding-top: 14px; border-top: 1px solid var(--line); }
.rd-hero-stat { flex: 1; min-width: 110px; }
.rd-hero-stat-val { font-size: 18px; font-weight: 700; color: var(--ink); font-variant-numeric: tabular-nums; }
.rd-hero-stat-lbl { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; margin-top: 3px; }

.rd-search-wrap {
  display: flex; align-items: center; gap: 8px;
  background: var(--paper); border: 1.5px solid var(--line); border-radius: 100px;
  padding: 0 12px; height: 36px; min-width: 210px; color: var(--muted);
}
.rd-search-wrap:focus-within { border-color: var(--gold); }
.rd-search { border: none; background: transparent; outline: none; font-family: 'Jost', sans-serif; font-size: 13px; color: var(--ink); width: 100%; min-width: 0; }
.rd-search-clr { border: none; background: none; color: var(--muted); font-size: 16px; line-height: 1; cursor: pointer; padding: 0 2px; }

.rd-desktop { display: flex; flex-direction: column; gap: 16px; }
.rd-empty { text-align: center; padding: 48px 24px; }
.rd-empty-ico { font-size: 32px; margin-bottom: 8px; }
.rd-empty-big { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 700; color: var(--plum); margin-bottom: 6px; }
.rd-empty-sub { font-size: 13.5px; color: var(--muted); margin-bottom: 18px; }
.rd-empty-actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }

.rd-group-card { padding: 0; overflow: hidden; }
.rd-group-head {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 14px 20px; background: linear-gradient(90deg, var(--plum), var(--wine)); color: #fff;
}
.rd-group-title { font-family: 'Cormorant Garamond', serif; font-size: 19px; font-weight: 700; }
.rd-group-meta { display: flex; align-items: center; gap: 12px; font-size: 12px; opacity: .92; }
.rd-group-add {
  border: 1px solid rgba(255,255,255,.35); background: rgba(255,255,255,.12);
  color: #fff; border-radius: 100px; padding: 5px 12px;
  font-family: 'Jost', sans-serif; font-size: 12px; font-weight: 600; cursor: pointer;
}
.rd-group-add:hover { background: rgba(255,255,255,.24); }

.rd-rows { display: flex; flex-direction: column; }
.rd-row {
  display: flex; align-items: center; gap: 14px;
  padding: 13px 20px; border-bottom: 1px solid var(--line);
  cursor: pointer; transition: background .15s;
}
.rd-row:last-child { border-bottom: none; }
.rd-row:hover { background: var(--ivory); }
.rd-row.done { background: rgba(205,159,101,.08); }
.rd-row.done .rd-kegiatan { text-decoration: line-through; color: var(--muted); }

.rd-time-col { flex: none; min-width: 112px; }
.rd-time-pill {
  display: inline-block; padding: 4px 10px; border-radius: 8px;
  background: var(--gold-soft); color: var(--plum); font-size: 12.5px; font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.rd-time-empty { font-size: 12px; color: var(--muted); font-style: italic; }

.rd-main { flex: 1; min-width: 0; }
.rd-kegiatan { font-size: 14.5px; font-weight: 600; color: var(--ink); line-height: 1.4; }
.rd-catatan { font-size: 12.5px; color: var(--muted); margin-top: 3px; }
.rd-by { font-size: 11px; color: var(--muted); opacity: .85; margin-top: 2px; }

.rd-tags { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; max-width: 280px; }
.rd-tag {
  font-size: 12px; font-weight: 500; color: var(--cacao);
  background: var(--ivory); border: 1px solid var(--line); border-radius: 100px; padding: 3px 10px;
}
.rd-actions { display: flex; gap: 4px; flex: none; }

@media (max-width: 680px) {
  .rd-hero { padding: 20px 18px 16px; border-radius: 20px; }
  .rd-hero-actions { width: 100%; }
  .rd-pdf-btn, .rd-wa-btn { flex: 1; text-align: center; }
  .rd-hero-stats { gap: 14px; }
  .rd-hero-stat { min-width: 90px; }
  .rd-search-wrap { flex: 1 1 100%; min-width: 0; }
}
</style>
