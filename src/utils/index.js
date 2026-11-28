export const fmt = n => 'Rp' + (Math.round(n || 0)).toLocaleString('id-ID')
export const grp = s => { s = String(s).replace(/\D/g, ''); return s ? parseInt(s).toLocaleString('id-ID') : '' }
export const num = s => parseInt(String(s).replace(/\D/g, '')) || 0
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]))

export function fmtDate(s) {
  if (!s) return '—'
  const [y, m, d] = s.split('-')
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des']
  return `${parseInt(d)} ${months[parseInt(m)-1]} ${y}`
}

export function daysLeft(date) {
  const d = new Date(date + 'T00:00:00')
  const t = new Date(); t.setHours(0, 0, 0, 0)
  return Math.round((d - t) / 86400000)
}

export function openLink(url) {
  if (!url) return
  url = String(url).trim()
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url
  window.open(url, '_blank', 'noopener')
}

export function downloadJSON(obj, filename) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }))
  a.download = filename
  a.click()
}

export function downloadCSV(name, content) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }))
  a.download = name
  a.click()
}

export function dateStamp() {
  const d = new Date()
  return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`
}

const csvCell = v => `"${String(v ?? '').replace(/"/g, '""')}"`
export function toCSV(headers, rows) {
  const lines = [headers.map(csvCell).join(',')]
  rows.forEach(r => lines.push(r.map(csvCell).join(',')))
  return '﻿' + lines.join('\n')
}

// Label "@ Rp ... × N org/undgn/hampers" buat kartu vendor tipe harga Per
// Pax. Angkanya SELALU dibaca live dari store (Single Source of Truth Tab
// Tamu — hadirOrangCount/rsvpUndanganCount/hampersCount), bukan dihitung
// ulang di sini, biar VendorTab.vue & MobileVendorList.vue nggak
// duplikasi logic yang sama.
export function vendorPaxMultText(v, store) {
  if (v.paxPengali === 'orang') return `${store.hadirOrangCount} org`
  if (v.paxPengali === 'undangan') return `${store.rsvpUndanganCount} undgn`
  if (v.paxPengali === 'hampers') return `${store.hampersCount} hampers`
  return v.paxManualVal
}

// Format currency input while preserving cursor position
export function formatCurrencyInput(e, item, field) {
  const len = e.target.value.length
  const start = e.target.selectionStart
  e.target.value = grp(e.target.value)
  item[field] = num(e.target.value)
  const d = e.target.value.length - len
  try { e.target.setSelectionRange(start + d, start + d) } catch (_) {}
}

export function venueCapText(v) {
  const min = v.kapasitasMin, max = v.kapasitasMaks
  if (min && max) return `${min} – ${max} Orang`
  if (max) return `Maks. ${max} Orang`
  if (min) return `Min. ${min} Orang`
  return ''
}

export function venueTimeText(v) {
  if (v.jamMulai && v.jamSelesai) return `${v.jamMulai} – ${v.jamSelesai}`
  if (v.jamMulai) return `Mulai ${v.jamMulai}`
  if (v.jamSelesai) return `Selesai ${v.jamSelesai}`
  return ''
}

const escHtml = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function printBrandedPDF({ title, docLabel, eyebrow, heading, metaChips = [], bodyHtml, footerRight = '' }) {
  const logoSvg = `<svg width="38" height="38" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="sm-pdf-clip"><rect x="0" y="0" width="64" height="34"/></clipPath></defs>
    <g transform="rotate(-35 25.5 32.5)">
      <ellipse cx="25.5" cy="32.5" rx="11.5" ry="19" stroke="#CD9F65" stroke-width="2.8"/>
      <ellipse cx="25.5" cy="32.5" rx="8.2" ry="15.7" stroke="#CD9F65" stroke-width="1.4" opacity="0.85"/>
    </g>
    <g transform="rotate(35 38.5 32.5)">
      <ellipse cx="38.5" cy="32.5" rx="11.5" ry="19" stroke="#6E151A" stroke-width="2.8"/>
      <ellipse cx="38.5" cy="32.5" rx="8.2" ry="15.7" stroke="#6E151A" stroke-width="1.4" opacity="0.9"/>
    </g>
    <g clip-path="url(#sm-pdf-clip)">
      <g transform="rotate(-35 25.5 32.5)">
        <ellipse cx="25.5" cy="32.5" rx="11.5" ry="19" stroke="#CD9F65" stroke-width="2.8"/>
        <ellipse cx="25.5" cy="32.5" rx="8.2" ry="15.7" stroke="#CD9F65" stroke-width="1.4" opacity="0.85"/>
      </g>
    </g>
    <path d="M54 9.5L55.3 13.7L59.5 15L55.3 16.3L54 20.5L52.7 16.3L48.5 15L52.7 13.7Z" fill="#CD9F65"/>
    <path d="M44.5 52.5C47.5 52.5 50.2 50.8 51.5 48.2C48.5 48.2 45.8 49.9 44.5 52.5Z" fill="#CD9F65"/>
    <path d="M49.5 54.5C52.5 54.8 55.2 53.5 56.8 51.2C53.8 50.9 51.1 52.2 49.5 54.5Z" fill="#CD9F65" opacity="0.88"/>
  </svg>`

  const floralCorner = `<svg width="110" height="110" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 8C28 10 46 22 56 40C38 34 20 24 8 8Z" fill="#CD9F65" fill-opacity="0.22"/>
    <path d="M12 46C28 38 44 40 58 50C44 54 28 54 12 46Z" fill="#6E151A" fill-opacity="0.14"/>
    <path d="M48 10C44 26 48 40 58 52C62 36 60 22 48 10Z" fill="#CD9F65" fill-opacity="0.25"/>
    <circle cx="26" cy="24" r="6" fill="#6E151A" fill-opacity="0.18"/>
    <circle cx="26" cy="24" r="2.5" fill="#CD9F65" fill-opacity="0.65"/>
    <circle cx="42" cy="18" r="3" fill="#CD9F65" fill-opacity="0.45"/>
    <circle cx="18" cy="38" r="2.5" fill="#6E151A" fill-opacity="0.22"/>
    <path d="M6 2C32 6 58 22 72 48" stroke="#CD9F65" stroke-opacity="0.35" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`

  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${escHtml(title)}</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #240808; margin: 0; font-size: 11.5px; line-height: 1.45; background: #fff; }
    .sheet {
      position: relative; border: 1.5px solid #e2d2be; border-radius: 14px;
      padding: 22px 24px 18px; background: #fffdf9; overflow: hidden;
    }
    .floral-tl { position: absolute; top: -4px; left: -4px; pointer-events: none; }
    .floral-br { position: absolute; bottom: -4px; right: -4px; transform: rotate(180deg); pointer-events: none; }
    .brand-bar {
      position: relative; z-index: 1;
      display: flex; justify-content: space-between; align-items: center;
      padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1px solid #eadcc9;
    }
    .brand-left { display: flex; align-items: center; gap: 10px; }
    .brand-name { font-family: Georgia, 'Times New Roman', serif; font-size: 17px; font-weight: 700; color: #6E151A; letter-spacing: .02em; }
    .brand-tag { font-size: 10px; color: #8c7a7a; letter-spacing: .06em; text-transform: uppercase; }
    .doc-pill {
      display: inline-block; padding: 4px 11px; border-radius: 100px;
      background: #f5ebd9; border: 1px solid #dfcaa8; color: #6E151A;
      font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
    }
    .hdr { position: relative; z-index: 1; text-align: center; margin-bottom: 18px; }
    .eyebrow { font-size: 10px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #CD9F65; }
    h1 { font-family: Georgia, 'Times New Roman', serif; margin: 4px 0 6px; font-size: 26px; color: #6E151A; font-weight: 700; }
    .meta-row { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; }
    .meta-chip {
      display: inline-block; padding: 3px 11px; border-radius: 100px;
      background: #fbf7f2; border: 1px solid #e7dac9; color: #5b4343; font-size: 11px; font-weight: 600;
    }
    .sec { position: relative; z-index: 1; margin-bottom: 15px; break-inside: avoid; }
    .sec-head {
      display: flex; justify-content: space-between; align-items: center;
      background: #6E151A; color: #fff; font-weight: 700; font-size: 12.5px;
      padding: 8px 13px; border-radius: 8px 8px 0 0;
    }
    .sec-cnt { font-weight: 500; font-size: 10.5px; opacity: .88; }
    table { width: 100%; border-collapse: collapse; border: 1px solid #e5dcd3; border-top: none; background: #fff; }
    th { text-align: left; background: #fbf7f2; color: #6E151A; font-size: 10px; text-transform: uppercase; letter-spacing: .05em; padding: 7px 10px; border-bottom: 1px solid #e5dcd3; }
    td { padding: 8px 10px; border-bottom: 1px solid #f2ebe3; vertical-align: top; }
    tr:last-child td { border-bottom: none; }
    .time-pill {
      display: inline-block; padding: 2px 8px; border-radius: 6px;
      background: #f5ebd9; color: #6E151A; font-weight: 700; font-size: 11px;
      white-space: nowrap; font-variant-numeric: tabular-nums;
    }
    .st-done { display: inline-block; padding: 2px 8px; border-radius: 100px; background: #EAF3DE; color: #2b5010; font-size: 10.5px; font-weight: 700; white-space: nowrap; }
    .st-todo { display: inline-block; padding: 2px 8px; border-radius: 100px; background: #fbf7f2; border: 1px solid #e5dcd3; color: #7a6666; font-size: 10.5px; font-weight: 600; white-space: nowrap; }
    .keg { font-weight: 600; color: #240808; }
    .note { font-size: 10.5px; color: #6b5858; margin-top: 2px; font-style: italic; }
    .ftr {
      position: relative; z-index: 1; margin-top: 14px; padding-top: 10px;
      border-top: 1px dashed #e5d8c8; display: flex; justify-content: space-between;
      font-size: 10px; color: #8c7a7a;
    }
  </style></head><body>
    <div class="sheet">
      <div class="floral-tl">${floralCorner}</div>
      <div class="floral-br">${floralCorner}</div>
      <div class="brand-bar">
        <div class="brand-left">
          ${logoSvg}
          <div>
            <div class="brand-name">Soulmate Planner</div>
            <div class="brand-tag">${escHtml(docLabel)}</div>
          </div>
        </div>
        <span class="doc-pill">${escHtml(docLabel)}</span>
      </div>
      <div class="hdr">
        <div class="eyebrow">${escHtml(eyebrow)}</div>
        <h1>${escHtml(heading)}</h1>
        <div class="meta-row">${metaChips.map(c => `<span class="meta-chip">${escHtml(c)}</span>`).join('')}</div>
      </div>
      ${bodyHtml}
      <div class="ftr">
        <span>Disusun bersama Soulmate Planner</span>
        <span>${escHtml(footerRight)}</span>
      </div>
    </div>
  </body></html>`

  const iframe = document.createElement('iframe')
  iframe.style.position = 'fixed'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = '0'
  document.body.appendChild(iframe)

  const doc = iframe.contentDocument || iframe.contentWindow.document
  doc.open()
  doc.write(html)
  doc.close()

  const cleanup = () => { try { iframe.remove() } catch (_) {} }
  iframe.contentWindow.onafterprint = cleanup
  setTimeout(() => {
    try {
      iframe.contentWindow.focus()
      iframe.contentWindow.print()
    } finally {
      setTimeout(cleanup, 1500)
    }
  }, 150)
}

export function exportRundownPDF({ groups, couple, venueName }) {
  const names = [couple?.pria, couple?.wanita].filter(Boolean).join(' & ')
  const tgl = couple?.tanggal ? fmtDate(couple.tanggal) : ''
  const totalItems = groups.reduce((s, g) => s + g.items.length, 0)
  const metaChips = [tgl ? `📅 ${tgl}` : '', venueName ? `🏛 ${venueName}` : '', `⏱ ${totalItems} Kegiatan`].filter(Boolean)

  const bodyHtml = groups.map(g => `
    <section class="sec">
      <div class="sec-head">
        <span>✦ ${escHtml(g.sesi)}</span>
        <span class="sec-cnt">${g.items.length} kegiatan</span>
      </div>
      <table>
        <thead>
          <tr>
            <th style="width:118px">Waktu</th>
            <th>Kegiatan &amp; Catatan</th>
            <th style="width:155px">PIC / Vendor</th>
            <th style="width:125px">Lokasi</th>
          </tr>
        </thead>
        <tbody>
          ${g.items.map(r => {
            const jam = r.jamMulai ? `${escHtml(r.jamMulai)}${r.jamSelesai ? ' – ' + escHtml(r.jamSelesai) : ''}` : 'TBD'
            return `<tr>
              <td><span class="time-pill">${jam}</span></td>
              <td>
                <div class="keg">${escHtml(r.kegiatan || 'Tanpa nama kegiatan')}</div>
                ${r.catatan ? `<div class="note">📝 ${escHtml(r.catatan)}</div>` : ''}
              </td>
              <td>${escHtml(r.pic || '—')}</td>
              <td>${escHtml(r.lokasi || '—')}</td>
            </tr>`
          }).join('')}
        </tbody>
      </table>
    </section>
  `).join('')

  printBrandedPDF({
    title: `Rundown Acara${names ? ' - ' + names : ''}`,
    docLabel: 'Rundown Hari H',
    eyebrow: 'Susunan Acara Pernikahan',
    heading: names || 'Hari Pernikahan',
    metaChips,
    bodyHtml,
    footerRight: 'Harap hadir 15 menit sebelum sesi dimulai',
  })
}

export function exportGiftsPDF({ rows, couple, statusMap }) {
  const names = [couple?.pria, couple?.wanita].filter(Boolean).join(' & ')
  const tgl = couple?.tanggal ? fmtDate(couple.tanggal) : ''
  const totalNilai = rows.reduce((s, g) => s + (g.hargaAktual || g.hargaEstimasi || 0), 0)
  const maharRows = rows.filter(g => g.type !== 'seserahan')
  const seserahanRows = rows.filter(g => g.type === 'seserahan')
  const groups = [
    { label: '💍 Mahar', items: maharRows },
    { label: '🎁 Seserahan', items: seserahanRows },
  ].filter(g => g.items.length > 0)

  const bodyHtml = groups.map(g => `
    <section class="sec">
      <div class="sec-head">
        <span>${g.label}</span>
        <span class="sec-cnt">${g.items.length} item</span>
      </div>
      <table>
        <thead>
          <tr>
            <th style="width:36px">No</th>
            <th>Nama Barang &amp; Toko</th>
            <th style="width:120px">Status</th>
            <th style="width:125px">Nominal</th>
            <th style="width:120px">Tanggal</th>
          </tr>
        </thead>
        <tbody>
          ${g.items.map((item, idx) => {
            const st = statusMap[item.status]?.label || 'Belum Dibeli'
            const done = item.status === 'sudah_diserahkan'
            const price = item.hargaAktual || item.hargaEstimasi || 0
            const isEst = !item.hargaAktual && item.hargaEstimasi > 0
            const dates = [
              item.tanggalPembelian ? `Beli: ${fmtDate(item.tanggalPembelian)}` : '',
              item.tanggalPenyerahan ? `Serah: ${fmtDate(item.tanggalPenyerahan)}` : '',
            ].filter(Boolean).join(' · ')
            return `<tr>
              <td>${idx + 1}</td>
              <td>
                <div class="keg">${escHtml(item.item || 'Tanpa nama')}</div>
                ${item.namaToko ? `<div class="note">🏪 ${escHtml(item.namaToko)}</div>` : ''}
                ${item.catatan ? `<div class="note">📝 ${escHtml(item.catatan)}</div>` : ''}
              </td>
              <td><span class="${done ? 'st-done' : 'st-todo'}">${escHtml(st)}</span></td>
              <td><span class="time-pill">${price ? fmt(price) : '—'}</span>${isEst ? '<div class="note">Estimasi</div>' : ''}</td>
              <td>${escHtml(dates || '—')}</td>
            </tr>`
          }).join('')}
        </tbody>
      </table>
    </section>
  `).join('')

  printBrandedPDF({
    title: `Mahar & Seserahan${names ? ' - ' + names : ''}`,
    docLabel: 'Mahar & Seserahan',
    eyebrow: 'Daftar Persiapan Mahar & Seserahan',
    heading: names || 'Mahar & Seserahan',
    metaChips: [tgl ? `📅 ${tgl}` : '', `🎁 ${rows.length} Item`, `💰 Total ${fmt(totalNilai)}`].filter(Boolean),
    bodyHtml,
    footerRight: `Dicetak ${fmtDate(new Date().toISOString().slice(0, 10))}`,
  })
}

export function exportAdminPDF({ groups, couple }) {
  const names = [couple?.pria, couple?.wanita].filter(Boolean).join(' & ')
  const tgl = couple?.tanggal ? fmtDate(couple.tanggal) : ''
  const total = groups.reduce((s, g) => s + g.items.length, 0)
  const done = groups.reduce((s, g) => s + g.items.filter(i => i.status).length, 0)

  const bodyHtml = groups.map(g => {
    const gDone = g.items.filter(i => i.status).length
    return `
      <section class="sec">
        <div class="sec-head">
          <span>✦ ${escHtml(g.grup || 'Bagian')}</span>
          <span class="sec-cnt">${gDone}/${g.items.length} lengkap</span>
        </div>
        <table>
          <thead>
            <tr>
              <th style="width:40px">No</th>
              <th>Syarat Dokumen</th>
              <th style="width:130px">Status</th>
            </tr>
          </thead>
          <tbody>
            ${g.items.map((it, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><div class="keg">${escHtml(it.syarat || '—')}</div></td>
                <td><span class="${it.status ? 'st-done' : 'st-todo'}">${it.status ? '✓ Sudah Lengkap' : '○ Belum Lengkap'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
    `
  }).join('')

  printBrandedPDF({
    title: `Dokumen Nikah${names ? ' - ' + names : ''}`,
    docLabel: 'Dokumen Nikah',
    eyebrow: 'Daftar Persyaratan Administrasi KUA',
    heading: names || 'Dokumen Nikah',
    metaChips: [tgl ? `📅 ${tgl}` : '', `📄 ${done}/${total} Syarat Lengkap`].filter(Boolean),
    bodyHtml,
    footerRight: 'Periksa kembali kelengkapan berkas sebelum mendaftar ke KUA',
  })
}

export function exportChecklistPDF({ groups, couple }) {
  const names = [couple?.pria, couple?.wanita].filter(Boolean).join(' & ')
  const tgl = couple?.tanggal ? fmtDate(couple.tanggal) : ''
  const total = groups.reduce((s, g) => s + g.items.length, 0)
  const done = groups.reduce((s, g) => s + g.items.filter(i => i.status).length, 0)

  const bodyHtml = groups.map(g => {
    const gDone = g.items.filter(i => i.status).length
    return `
      <section class="sec">
        <div class="sec-head">
          <span>✦ ${escHtml(g.kategori || 'Kategori')}</span>
          <span class="sec-cnt">${gDone}/${g.items.length} selesai</span>
        </div>
        <table>
          <thead>
            <tr>
              <th style="width:40px">No</th>
              <th>Tugas &amp; Catatan</th>
              <th style="width:115px">Deadline</th>
              <th style="width:120px">Status</th>
            </tr>
          </thead>
          <tbody>
            ${g.items.map((it, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>
                  <div class="keg">${escHtml(it.tugas || '—')}</div>
                  ${it.catatan ? `<div class="note">📝 ${escHtml(it.catatan)}</div>` : ''}
                </td>
                <td>${it.deadline ? `<span class="time-pill">${escHtml(fmtDate(it.deadline))}</span>` : '—'}</td>
                <td><span class="${it.status ? 'st-done' : 'st-todo'}">${it.status ? '✓ Selesai' : '○ Belum'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
    `
  }).join('')

  printBrandedPDF({
    title: `Checklist Persiapan${names ? ' - ' + names : ''}`,
    docLabel: 'Checklist Persiapan',
    eyebrow: 'Daftar Tugas Persiapan Pernikahan',
    heading: names || 'Checklist Persiapan',
    metaChips: [tgl ? `📅 ${tgl}` : '', `✅ ${done}/${total} Tugas Selesai`].filter(Boolean),
    bodyHtml,
    footerRight: 'Pantau progres persiapan bersama Soulmate Planner',
  })
}
