<template>
  <div class="mrd-wrap">
    <div v-if="!groups.length" class="mrd-empty">
      <div class="mrd-empty-big">{{ hasItems ? 'Tidak ada kegiatan yang cocok' : 'Belum ada rundown acara' }}</div>
      <div>{{ hasItems ? 'Coba ubah filter sesi atau kata pencarian.' : 'Mulai cepat pakai template Akad & Resepsi atau tambah kegiatan baru.' }}</div>
      <div v-if="!hasItems" class="mrd-empty-actions">
        <button type="button" class="mrd-empty-btn" @click="$emit('seed')">✨ Pakai Template</button>
        <button type="button" class="mrd-empty-btn solid" @click="$emit('add')">＋ Tambah Acara</button>
      </div>
    </div>

    <div v-for="g in groups" :key="g.sesi" class="mrd-group">
      <div class="mrd-group-head">
        <span class="mrd-group-title">{{ g.sesi }}</span>
        <span class="mrd-group-cnt">{{ g.items.filter(i => i.selesai).length }}/{{ g.items.length }}</span>
      </div>

      <div v-for="r in g.items" :key="r.id" class="mrd-card" :class="{ done: r.selesai }" @click="$emit('edit', r.id)">
        <div class="mrd-top">
          <span class="mrd-time">
            <template v-if="r.jamMulai || r.jamSelesai">
              🕒 {{ r.jamMulai || '—' }}<template v-if="r.jamSelesai"> – {{ r.jamSelesai }}</template>
            </template>
            <template v-else>🕒 Waktu belum diisi</template>
          </span>
          <div class="mrd-top-right" @click.stop>
            <SwitchToggle :model-value="!!r.selesai" title="Sudah berlangsung?" @update:model-value="val => $emit('toggle', r, val)" />
          </div>
        </div>

        <div class="mrd-title">{{ r.kegiatan || 'Tanpa nama kegiatan' }}</div>

        <div v-if="r.pic || r.lokasi" class="mrd-meta">
          <span v-if="r.pic" class="mrd-pill">👤 {{ r.pic }}</span>
          <span v-if="r.lokasi" class="mrd-pill">📍 {{ r.lokasi }}</span>
        </div>

        <div v-if="r.catatan" class="mrd-note">📝 {{ r.catatan }}</div>
        <div v-if="r.updatedBy" class="mrd-by">Diubah oleh {{ r.updatedBy }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SwitchToggle from '../components/SwitchToggle.vue'

defineProps({
  groups: { type: Array, default: () => [] },
  hasItems: { type: Boolean, default: false },
})
defineEmits(['edit', 'toggle', 'add', 'seed'])
</script>

<style scoped>
.mrd-wrap { display: flex; flex-direction: column; gap: 16px; }
.mrd-empty {
  text-align: center; padding: 36px 18px;
  background: var(--paper); border: 1px solid var(--line); border-radius: 18px;
  color: var(--muted); font-size: 13.5px;
}
.mrd-empty-big { font-family: 'Cormorant Garamond', serif; font-size: 20px; font-weight: 700; color: var(--plum); margin-bottom: 6px; }
.mrd-empty-actions { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
.mrd-empty-btn {
  padding: 9px 14px; border-radius: 100px; border: 1.5px solid var(--line);
  background: var(--ivory); color: var(--plum); font-family: 'Jost', sans-serif;
  font-size: 12.5px; font-weight: 600; cursor: pointer;
}
.mrd-empty-btn.solid { background: var(--plum); color: #fff; border-color: var(--plum); }

.mrd-group { display: flex; flex-direction: column; gap: 8px; }
.mrd-group-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 2px 4px;
}
.mrd-group-title {
  font-family: 'Cormorant Garamond', serif; font-size: 19px; font-weight: 700; color: var(--plum);
}
.mrd-group-cnt {
  font-size: 11.5px; font-weight: 600; color: var(--muted);
  background: var(--paper); border: 1px solid var(--line); border-radius: 100px; padding: 2px 9px;
}

.mrd-card {
  background: var(--paper); border: 1px solid var(--line); border-left: 3.5px solid var(--gold);
  border-radius: 16px; padding: 13px 14px;
  display: flex; flex-direction: column; gap: 6px;
  cursor: pointer; transition: background .15s;
}
.mrd-card:active { background: var(--ivory); }
.mrd-card.done { border-left-color: #3B6D11; opacity: .78; }
.mrd-card.done .mrd-title { text-decoration: line-through; color: var(--muted); }

.mrd-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.mrd-time { font-size: 12px; font-weight: 700; color: var(--plum); font-variant-numeric: tabular-nums; }
.mrd-title { font-family: 'Jost', sans-serif; font-size: 15px; font-weight: 600; color: var(--ink); line-height: 1.35; }
.mrd-meta { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 2px; }
.mrd-pill {
  font-size: 11.5px; font-weight: 500; color: var(--cacao);
  background: var(--ivory); border: 1px solid var(--line); border-radius: 100px; padding: 2px 9px;
}
.mrd-note { font-size: 12.5px; color: var(--muted); line-height: 1.45; }
.mrd-by { font-size: 11px; color: var(--muted); opacity: .85; }
</style>
