<template>
  <div class="overlay" :class="{ show: show }" @click.self="$emit('close')">
    <div class="modal" v-if="show">
      <h3>{{ isEdit ? 'Edit Kegiatan Rundown' : 'Tambah Kegiatan Rundown' }}</h3>
      <div class="sub">Susun jadwal acara Hari H agar pasangan, keluarga, dan vendor selaras.</div>

      <div class="field">
        <label>Sesi Acara</label>
        <div class="rd-chips">
          <button
            v-for="s in RUNDOWN_SESSIONS"
            :key="s"
            type="button"
            class="rd-chip"
            :class="{ on: form.sesi === s }"
            @click="form.sesi = s"
          >{{ s }}</button>
        </div>
        <input
          v-model="form.sesi"
          type="text"
          placeholder="Atau ketik nama sesi (mis. Siraman, Pengajian)..."
          style="margin-top:8px"
        >
      </div>

      <div class="row2">
        <div class="field">
          <label>Jam Mulai</label>
          <input v-model="form.jamMulai" type="time">
        </div>
        <div class="field">
          <label>Jam Selesai</label>
          <input v-model="form.jamSelesai" type="time">
        </div>
      </div>

      <div class="field">
        <label>Nama Kegiatan</label>
        <input v-model="form.kegiatan" type="text" placeholder="cth: Prosesi Akad Nikah & Ijab Kabul" autofocus>
      </div>

      <div class="field">
        <label>PIC / Vendor Bertugas</label>
        <input v-model="form.pic" type="text" placeholder="cth: WO, MC, Nama Keluarga...">
        <div v-if="activeVendors.length" class="rd-vendor-picks">
          <span class="rd-pick-lbl">Pilih cepat vendor:</span>
          <button
            v-for="v in activeVendors"
            :key="v.id"
            type="button"
            class="rd-pick-chip"
            :class="{ on: form.pic === v.nama }"
            @click="form.pic = v.nama"
          >{{ v.nama }}</button>
        </div>
      </div>

      <div class="field">
        <label>Lokasi / Area</label>
        <input v-model="form.lokasi" type="text" placeholder="cth: Meja Akad, Pelaminan, Ruang Rias">
      </div>

      <div class="field">
        <label>Catatan Teknis</label>
        <textarea v-model="form.catatan" rows="2" placeholder="Perlengkapan, cue lagu, atau detail penting lainnya..."></textarea>
      </div>

      <div v-if="isEdit && item?.updatedBy" class="rd-by">Terakhir diubah oleh {{ item.updatedBy }}</div>

      <div class="modal-actions">
        <button class="btn btn-ghost" @click="$emit('close')">Batal</button>
        <button class="btn" @click="onSave">Simpan</button>
      </div>
      <button v-if="isEdit" type="button" class="rd-del-link" @click="onDelete">Hapus Kegiatan</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import { useWeddingStore } from '../../stores/wedding'
import { RUNDOWN_SESSIONS } from '../../data/constants'
import { useFormDraft } from '../../composables/useFormDraft'

const props = defineProps({
  show: Boolean,
  editId: { default: null },
  defaultSesi: { type: String, default: 'Akad Nikah' },
})
const emit = defineEmits(['close'])
const store = useWeddingStore()

const item   = computed(() => props.editId != null ? store.rundown.find(r => r.id === props.editId) : null)
const isEdit = computed(() => !!item.value)
const activeVendors = computed(() => store.vendors.filter(v => v.jadi && v.nama))

const form = reactive({
  sesi: 'Akad Nikah',
  jamMulai: '',
  jamSelesai: '',
  kegiatan: '',
  pic: '',
  lokasi: '',
  catatan: '',
})

function resetForm() {
  const r = item.value
  form.sesi       = r?.sesi       || props.defaultSesi || 'Akad Nikah'
  form.jamMulai   = r?.jamMulai   || ''
  form.jamSelesai = r?.jamSelesai || ''
  form.kegiatan   = r?.kegiatan   || ''
  form.pic        = r?.pic        || ''
  form.lokasi     = r?.lokasi     || ''
  form.catatan    = r?.catatan    || ''
}

watch(() => props.show, open => { if (open) resetForm() })

useFormDraft('rundown', {
  show: () => props.show,
  form,
  context: () => props.editId ?? null,
  onRestore: () => store.toast('Isian terakhirmu dipulihkan'),
})

async function onSave() {
  if (!form.kegiatan.trim()) { store.toast('Nama kegiatan belum diisi'); return }
  const payload = {
    sesi:       form.sesi.trim() || 'Akad Nikah',
    jamMulai:   form.jamMulai || '',
    jamSelesai: form.jamSelesai || '',
    kegiatan:   form.kegiatan.trim(),
    pic:        form.pic.trim(),
    lokasi:     form.lokasi.trim(),
    catatan:    form.catatan.trim(),
  }
  if (isEdit.value && item.value) {
    Object.assign(item.value, payload, { updatedBy: store.currentUserName })
    store.saveRundown()
    store.toast('Rundown diperbarui')
  } else {
    const ok = await store.addRundownItem(payload)
    if (!ok) return
    store.toast('Kegiatan ditambahkan ke Rundown')
  }
  emit('close')
}

async function onDelete() {
  if (!item.value) return
  const id = item.value.id
  await store.delRundown(id)
  if (!store.rundown.find(r => r.id === id)) emit('close')
}
</script>

<style scoped>
.rd-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.rd-chip {
  padding: 6px 12px; border-radius: 100px; border: 1.5px solid var(--line);
  background: var(--paper); color: var(--cacao); font-family: 'Jost', sans-serif;
  font-size: 12.5px; font-weight: 500; cursor: pointer; transition: .15s;
}
.rd-chip.on { background: var(--plum); color: #fff; border-color: var(--plum); }
.rd-vendor-picks { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
.rd-pick-lbl { font-size: 11.5px; color: var(--muted); }
.rd-pick-chip {
  padding: 3px 10px; border-radius: 100px; border: 1px solid var(--line);
  background: var(--ivory); color: var(--cacao); font-family: 'Jost', sans-serif;
  font-size: 11.5px; cursor: pointer;
}
.rd-pick-chip.on { background: var(--gold-soft); border-color: var(--gold); color: var(--plum); font-weight: 600; }
.rd-by { font-size: 11.5px; color: var(--muted); margin-top: -4px; margin-bottom: 10px; }
.rd-del-link {
  display: block; width: 100%; margin-top: 12px; padding: 8px;
  border: none; background: none; color: var(--rose); font-family: 'Jost', sans-serif;
  font-size: 13px; font-weight: 600; cursor: pointer;
}
.rd-del-link:hover { text-decoration: underline; }
</style>
