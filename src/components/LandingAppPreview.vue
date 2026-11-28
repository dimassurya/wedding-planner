<template>
  <div class="lap-phone">
    <!-- Realistic iPhone frame with Dynamic Island + Status Bar -->
    <div class="lap-shell">
      <div class="lap-statusbar">
        <span class="lap-time">9:41</span>
        <div class="lap-island"></div>
        <div class="lap-sys">
          <svg width="13" height="10" viewBox="0 0 16 12" fill="currentColor"><rect x="1" y="7" width="2.5" height="4" rx="0.8"/><rect x="5" y="5" width="2.5" height="6" rx="0.8"/><rect x="9" y="3" width="2.5" height="8" rx="0.8"/><rect x="13" y="1" width="2.5" height="10" rx="0.8"/></svg>
          <svg width="16" height="10" viewBox="0 0 22 12" fill="none"><rect x="1" y="1.5" width="17" height="9" rx="2.5" stroke="currentColor" stroke-width="1.3"/><rect x="3" y="3.5" width="12" height="5" rx="1" fill="currentColor"/><path d="M19.5 4.2v3.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        </div>
      </div>

      <!-- Mini App Header (matches MobileHeader.vue) -->
      <div class="lap-header">
        <div class="lap-brand">
          <BrandLogo :size="17" />
          <span>Soulmate Planner</span>
        </div>
        <div class="lap-hdr-actions">
          <span class="lap-hdr-ico">?</span>
          <span class="lap-hdr-ico">☰</span>
        </div>
      </div>

      <!-- Scrollable App Viewport (scrollbar hidden like real mobile) -->
      <div class="lap-scroll">
        <!-- 0: BUDGET (1:1 with BudgetTab + MobileBudgetList) -->
        <div v-if="modelValue === 0" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-hero-lbl">💰 Budget Pernikahan</div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: budgetPaidPct + '%' }"></div></div>
            <div class="lap-prog-meta">
              <span><b>{{ budgetPaidPct }}%</b> terbayar dari Rp114,5jt</span>
            </div>
            <div class="lap-bh-stats" style="grid-template-columns: repeat(3, 1fr);">
              <div>
                <b>Rp114,5jt</b>
                <span>Total Biaya</span>
                <div class="lap-bh-delta">Hemat Rp5,5jt</div>
              </div>
              <div><b>Rp69,5jt</b><span>Sudah Dibayar</span></div>
              <div><b style="color: #F0E6CB;">Rp45,0jt</b><span>Sisa Tagihan</span></div>
            </div>
            <div class="lap-bh-insight">✨ Hemat Rp5,5jt dari total estimasi awal!</div>
          </div>

          <!-- View Switch + Action + Filter Chips -->
          <div class="lap-row-between">
            <div class="lap-chips" style="flex: 1;">
              <button type="button" class="lap-chip" :class="{ active: budgetView === 'table' }" @click="budgetView = 'table'">📋 Tabel</button>
              <button type="button" class="lap-chip" :class="{ active: budgetView === 'jadwal' }" @click="budgetView = 'jadwal'">📅 Jadwal</button>
            </div>
            <span class="lap-add-pill">+ Tambah Item</span>
          </div>

          <div v-if="budgetView === 'table'" class="lap-chips">
            <button
              v-for="f in ['all', 'belum', 'cicilan', 'lunas']" :key="f" type="button"
              class="lap-chip" :class="{ active: budgetFilter === f }"
              @click="budgetFilter = f"
            >
              {{ f === 'all' ? 'Semua' : f === 'belum' ? 'Belum Dibayar' : f === 'cicilan' ? 'DP / Cicilan' : 'Lunas' }}
            </button>
          </div>

          <!-- Jadwal View -->
          <template v-if="budgetView === 'jadwal'">
            <div v-for="j in budgetSchedule" :key="j.id" class="lap-card lap-tl-row">
              <span class="lap-tl-date">{{ j.date }}</span>
              <div class="lap-tl-body">
                <div class="lap-card-title">{{ j.item }}</div>
                <span class="lap-muted">{{ j.termin }}</span>
              </div>
              <span class="lap-plum">{{ j.amount }}</span>
            </div>
          </template>

          <!-- Tabel / MobileBudgetList Cards -->
          <template v-else>
            <div class="lap-muted" style="text-align: center; font-size: 8px;">Tekan lama kartu untuk pilih banyak</div>
            <div
              v-for="b in filteredBudget" :key="b.id"
              class="lap-card" :class="{ 'lap-card-open': expandedBudget === b.id }"
            >
              <div class="lap-mg-head" @click="expandedBudget = expandedBudget === b.id ? null : b.id">
                <span class="lap-mg-name">{{ b.item }}</span>
                <span class="lap-chev" :class="{ open: expandedBudget === b.id }">⌄</span>
              </div>

              <div class="lap-mb-badges" @click="expandedBudget = expandedBudget === b.id ? null : b.id">
                <span class="lap-origin-tag" :class="'orig-' + b.originType">{{ b.origin }}</span>
                <span class="lap-status" :class="b.lunas ? 'st-ok' : 'st-warn'">
                  {{ b.lunas ? '● Lunas' : '● DP / Cicilan' }}
                </span>
                <span v-if="b.selisih" class="lap-selisih-tag">{{ b.selisih }}</span>
              </div>

              <div class="lap-mb-price" @click="expandedBudget = expandedBudget === b.id ? null : b.id">
                <div>
                  <b class="lap-vprice">{{ b.aktual }}</b>
                  <span class="lap-muted" style="margin-left: 4px;">Harga Aktual</span>
                </div>
                <span v-if="b.tempo && !b.lunas" class="lap-due-pill">📅 {{ b.tempo }}</span>
              </div>

              <div class="lap-prog-track dark" style="margin-top: 5px;">
                <div class="lap-prog-fill" :style="{ width: b.pct + '%', background: b.lunas ? '#3B6D11' : '#CD9F65' }"></div>
              </div>
              <div class="lap-muted" style="margin-top: 3px;">{{ b.dibayar }} dari {{ b.aktual }}</div>

              <!-- Expandable Termin Panel -->
              <div v-if="expandedBudget === b.id" class="lap-guest-detail">
                <div v-for="(tm, idx) in b.termins" :key="idx" class="lap-termin-row">
                  <span>{{ tm.label }} · {{ tm.date }}</span>
                  <span :style="{ color: tm.paid ? '#2b5010' : '#7a5c28', fontWeight: 600 }">
                    {{ tm.amount }} {{ tm.paid ? '✓' : '⏳' }}
                  </span>
                </div>
                <div class="lap-termin-manage">Atur DP &amp; pembayaran →</div>
              </div>
            </div>
          </template>
        </div>

        <!-- 1: TABUNGAN (1:1 with FinanceTab + MobileFinanceList) -->
        <div v-else-if="modelValue === 1" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-hero-lbl">💰 Tabungan Nikah</div>
            <div class="lap-muted" style="color: rgba(255,255,255,0.72); margin-top: 3px;">Saldo Tabungan</div>
            <div class="lap-hero-val">Rp96.000.000</div>
            <div class="lap-prog-track"><div class="lap-prog-fill" style="width: 64%"></div></div>
            <div class="lap-prog-meta"><span>64%</span><span>dari target terkumpul</span></div>
            <div class="lap-hero-row">
              <div><span>🎯 Target Dana</span><b>Rp150.000.000</b></div>
              <div class="lap-right"><span>Masih Perlu Ditabung</span><b>Rp54.000.000</b></div>
            </div>
            <div class="lap-fh-btn">+ Catat Transaksi</div>
          </div>

          <div class="lap-grid-2">
            <div class="lap-card">
              <div class="lap-plus">+ Rp104,5jt</div>
              <div class="lap-muted">Total Dana Masuk</div>
            </div>
            <div class="lap-card">
              <div class="lap-minus">− Rp8,5jt</div>
              <div class="lap-muted">Total Dana Keluar</div>
            </div>
            <div class="lap-card">
              <div class="lap-plum">Rp114,5jt</div>
              <div class="lap-muted">Total Biaya (Budget)</div>
            </div>
            <div class="lap-card">
              <div class="lap-plum">Rp45,0jt</div>
              <div class="lap-muted">Tagihan Tersisa</div>
            </div>
          </div>

          <div class="lap-chips">
            <button
              v-for="s in ['all', 'masuk', 'keluar', 'pria', 'wanita']" :key="s" type="button"
              class="lap-chip" :class="{ active: savingFilter === s }"
              @click="savingFilter = s"
            >
              {{ s === 'all' ? 'Semua' : s === 'masuk' ? 'Masuk' : s === 'keluar' ? 'Keluar' : s === 'pria' ? 'Pria' : 'Wanita' }}
            </button>
          </div>

          <div v-for="t in filteredSavings" :key="t.id" class="lap-card lap-row-between">
            <div>
              <div class="lap-card-title">{{ t.title }}</div>
              <div class="lap-muted">{{ t.date }} · {{ t.sideLabel }}</div>
            </div>
            <span :class="t.type === 'keluar' ? 'lap-minus' : 'lap-plus'">
              {{ t.type === 'keluar' ? '−' : '+' }}{{ t.amount }}
            </span>
          </div>
        </div>

        <!-- 2: CHECKLIST (1:1 with ChecklistTab) -->
        <div v-else-if="modelValue === 2" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-row-between">
              <span class="lap-hero-lbl">✅ Checklist Persiapan</span>
              <span class="lap-pdf-pill">📄 Export PDF</span>
            </div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: checklistPct + '%' }"></div></div>
            <div class="lap-prog-meta"><span>{{ checklistPct }}%</span><span>tugas selesai</span></div>
            <div class="lap-bh-stats" style="grid-template-columns: repeat(3, 1fr);">
              <div><b>{{ checklistItems.length }}</b><span>Total Tugas</span></div>
              <div><b>{{ checklistDone }}</b><span>Selesai</span></div>
              <div><b style="color: #F0E6CB;">{{ checklistItems.length - checklistDone }}</b><span>Belum</span></div>
            </div>
          </div>

          <input
            v-model="checklistQuery"
            type="text"
            placeholder="Cari tugas atau catatan..."
            class="lap-search"
          >

          <div class="lap-chips">
            <button
              v-for="f in ['all', 'todo', 'done']" :key="f" type="button"
              class="lap-chip" :class="{ active: checklistFilter === f }"
              @click="checklistFilter = f"
            >
              {{ f === 'all' ? 'Semua' : f === 'todo' ? 'Belum Selesai' : 'Selesai' }}
            </button>
          </div>

          <button
            v-for="c in filteredChecklist" :key="c.id" type="button"
            class="lap-card lap-check-row"
            @click="c.done = !c.done"
          >
            <span class="lap-cbx" :class="{ checked: c.done }">
              <template v-if="c.done">✓</template>
            </span>
            <span class="lap-check-lbl" :class="{ done: c.done }">{{ c.title }}</span>
            <span class="lap-muted">{{ c.done ? 'Selesai' : c.due }}</span>
          </button>
        </div>

        <!-- 3: TAMU (1:1 with GuestsTab + MobileGuestList, compact) -->
        <div v-else-if="modelValue === 3" class="lap-stack lap-tamu-compact">
          <!-- 1. Hero Dashboard + Interactive Kehadiran Chips -->
          <div class="lap-hero-card lap-tamu-hero">
            <div class="lap-hero-lbl">👥 Ringkasan Tamu</div>
            <div class="lap-tamu-nums">
              <div><b>{{ guests.length }}</b><span>Undangan</span></div>
              <i class="lap-sep"></i>
              <div><b>{{ totalGuestOrang }}</b><span>Diundang</span></div>
              <i class="lap-sep"></i>
              <div><b class="text-gold">{{ guestHadirOrang }}</b><span>Estimasi Tamu</span></div>
            </div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: rsvpPct + '%' }"></div></div>
            <div class="lap-prog-meta"><span>{{ rsvpPct }}% RSVP</span><span>⏳ {{ belumCount }} belum konfirmasi</span></div>
            <div class="lap-hero-chips">
              <button
                v-for="k in ['all', 'belum', 'hadir', 'tidak', 'hampers']" :key="k" type="button"
                class="lap-hchip" :class="{ on: guestKehFilter === k }"
                @click="guestKehFilter = k"
              >
                {{ k === 'all' ? 'Semua' : k === 'belum' ? '⏳ Belum' : k === 'hadir' ? '✓ Hadir' : k === 'tidak' ? '✕ Tidak' : '🎁 Hampers' }}
              </button>
            </div>
          </div>

          <!-- 2. Statistik Lengkap (Collapsible) -->
          <div class="lap-card" style="padding: 0; overflow: hidden;">
            <button type="button" class="lap-det-head" @click="guestStatOpen = !guestStatOpen">
              <span>📊 Statistik Lengkap</span>
              <span>{{ guestStatOpen ? '▲ Tutup' : '▼ Lihat Detail' }}</span>
            </button>
            <div v-if="guestStatOpen" class="lap-det-body">
              <div class="lap-grid-2">
                <div class="lap-pihak-box pria">
                  <b>👨 Pihak Pria</b>
                  <span>10 org · 4 undangan</span>
                </div>
                <div class="lap-pihak-box wanita">
                  <b>👩 Pihak Wanita</b>
                  <span>10 org · 4 undangan</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 3. Insight Hari Ini -->
          <div class="lap-card lap-ins-card">
            <div class="lap-kicker" style="color: #6E151A; margin-bottom: 2px;">✨ Insight Hari Ini</div>
            <div class="lap-ins-row lap-clickable" @click="guestKehFilter = 'belum'">⏳ <b>{{ belumCount }} undangan</b> belum konfirmasi.</div>
            <div class="lap-ins-row">✅ Masih muat, <b>sisa 380 kursi</b> dari kapasitas venue.</div>
            <div class="lap-ins-row">⚠️ <b>3 tamu</b> butuh perhatian khusus (VIP, Lansia).</div>
          </div>

          <!-- 4. Search + All Relation Filter Chips -->
          <input
            v-model="guestQuery"
            type="text"
            placeholder="Cari nama tamu..."
            class="lap-search"
          >

          <div class="lap-chips">
            <button
              v-for="rc in guestRelasiChips" :key="rc.id" type="button"
              class="lap-chip" :class="{ active: guestRelFilter === rc.id }"
              @click="guestRelFilter = rc.id"
            >
              {{ rc.label }}
            </button>
          </div>

          <!-- 5. Guest Cards (Pria -> Wanita sorted, compact) -->
          <div
            v-for="g in filteredGuests" :key="g.id"
            class="lap-card lap-guest-card" :class="{ 'lap-card-open': expandedGuest === g.id }"
          >
            <div class="lap-mg-head" @click="expandedGuest = expandedGuest === g.id ? null : g.id">
              <div class="lap-mg-ident">
                <span class="lap-mg-name">{{ g.nama }}</span>
                <span class="lap-mg-pax">({{ g.jumlah }} org)</span>
                <span class="lap-rel-badge" :style="{ background: g.badgeBg }">{{ g.badge }}</span>
                <span v-if="g.tags.length" class="lap-tags">{{ g.tags.join(' ') }}</span>
              </div>
              <span class="lap-chev" :class="{ open: expandedGuest === g.id }">⌄</span>
            </div>

            <div class="lap-mg-actions">
              <button
                type="button"
                class="lap-keh-sel"
                :class="'kh-' + g.kehadiran"
                @click.stop="cycleKehadiran(g)"
              >
                <span>{{ kehadiranLabel(g.kehadiran) }}</span>
                <span class="lap-keh-arr">▾</span>
              </button>
              <span class="lap-mini-act">✎</span>
            </div>

            <div v-if="expandedGuest === g.id" class="lap-guest-detail">
              <div>💌 Diundang ke: <b>{{ g.undangan }}</b></div>
              <div v-if="g.note" class="lap-note">📝 {{ g.note }}</div>
            </div>
          </div>
        </div>

        <!-- 4: TIMELINE -->
        <div v-else-if="modelValue === 4" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-hero-lbl">📅 Timeline Menuju Hari H</div>
            <div class="lap-muted" style="color: rgba(255,255,255,0.78); margin-top: 3px;">Gabungan otomatis deadline Checklist, Pembayaran &amp; Vendor</div>
          </div>
          <div class="lap-chips">
            <button
              v-for="cat in ['Semua', 'Pembayaran', 'Checklist', 'Vendor']" :key="cat" type="button"
              class="lap-chip" :class="{ active: timelineCat === cat }"
              @click="timelineCat = cat"
            >
              {{ cat }}
            </button>
          </div>
          <div v-for="tl in filteredTimeline" :key="tl.id" class="lap-card lap-tl-row">
            <span class="lap-tl-date">{{ tl.date }}</span>
            <div class="lap-tl-body">
              <div class="lap-card-title">{{ tl.title }}</div>
              <span class="lap-status st-warn">{{ tl.cat }}</span>
            </div>
            <span class="lap-muted">{{ tl.meta }}</span>
          </div>
        </div>

        <!-- 5: VENDOR (1:1 with VendorHeroMobile + MobileVendorList) -->
        <div v-else-if="modelValue === 5" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-row-between">
              <span class="lap-hero-lbl">💍 Persiapan Vendor</span>
              <b style="font-size: 11px; color: #F0E6CB;">{{ vendorPct }}%</b>
            </div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: vendorPct + '%' }"></div></div>
            <div class="lap-prog-meta">
              <span>{{ vendorDecided }} dari 6 kategori selesai</span>
            </div>

            <div class="lap-hero-chips">
              <button
                v-for="st in ['all', 'dipakai', 'included', 'dipertimbangkan', 'batal']" :key="st" type="button"
                class="lap-hchip" :class="{ on: vendorFilter === st }"
                @click="vendorFilter = st"
              >
                {{ vendorHeroBucketLabel(st) }}
              </button>
            </div>

            <div class="lap-vhm-div"></div>
            <div class="lap-row-between">
              <div>
                <div class="lap-muted" style="color: rgba(240,230,203,0.8);">💰 Budget Vendor</div>
                <div class="lap-hero-val" style="font-size: 16px;">{{ vendorTotalBiaya }}</div>
              </div>
              <div class="lap-muted" style="color: rgba(255,255,255,0.8);">{{ vendorDipakaiCount }} vendor dipakai</div>
            </div>

            <div class="lap-vhm-next">
              <span>📌 Langkah Berikutnya:</span>
              <span class="lap-vhm-nchip" @click="vendorCat = 'mua'">💄 MUA</span>
              <span class="lap-vhm-nchip" @click="vendorCat = 'all'">🎵 Musik</span>
            </div>
          </div>

          <input
            v-model="vendorQuery"
            type="text"
            placeholder="Cari vendor atau paket..."
            class="lap-search"
          >

          <!-- Category Pills -->
          <div class="lap-chips">
            <button
              v-for="c in vendorCats" :key="c.id" type="button"
              class="lap-chip" :class="{ active: vendorCat === c.id }"
              @click="vendorCat = c.id"
            >
              {{ c.ico }} {{ c.label }}
            </button>
          </div>

          <!-- Real MobileVendorList Cards -->
          <div
            v-for="v in filteredVendors" :key="v.id"
            class="lap-card" :class="{ 'lap-card-open': expandedVendor === v.id }"
          >
            <div class="lap-mg-head" @click="expandedVendor = expandedVendor === v.id ? null : v.id">
              <div class="lap-mg-ident" style="flex: 1;">
                <span style="font-size: 13px;">{{ v.ico }}</span>
                <span class="lap-mg-name">{{ v.name }}</span>
              </div>
              <button
                v-if="v.status !== 'included'"
                type="button"
                class="lap-vstatus"
                :class="'vs-' + v.status"
                @click.stop="cycleVendorStatus(v)"
                title="Klik untuk ubah status"
              >
                {{ vendorStatusShort(v.status) }} ↻
              </button>
              <span v-else class="lap-vstatus vs-included">🔗 Included</span>
            </div>

            <div class="lap-vsub" @click="expandedVendor = expandedVendor === v.id ? null : v.id">
              <span class="lap-vcat">{{ v.catLabel }}</span>
              <span v-if="v.paket" class="lap-vdot">· {{ v.paket }}</span>
            </div>

            <div class="lap-vprice-row" @click="expandedVendor = expandedVendor === v.id ? null : v.id">
              <span class="lap-vprice">{{ v.price }}</span>
              <span class="lap-muted">{{ v.tipeHarga }}</span>
            </div>

            <div v-if="v.status === 'included' && v.includedFrom" class="lap-vinc">
              🔗 Included dari {{ v.includedFrom }}
            </div>

            <!-- Expandable Detail: Payment Bar + PIC / WA / Kapasitas -->
            <div v-if="expandedVendor === v.id" class="lap-guest-detail">
              <div v-if="v.payTotal > 0" class="lap-vpay">
                <div class="lap-row-between">
                  <span :style="{ color: v.payPaid >= v.payTotal ? '#2b5010' : '#6E151A', fontWeight: 700 }">
                    {{ v.payPaid >= v.payTotal ? 'Lunas ✓' : 'Sisa ' + v.paySisa }}
                  </span>
                  <span>dibayar {{ v.payPaidStr }} / {{ v.price }}</span>
                </div>
                <div class="lap-prog-track dark" style="margin-top: 4px;">
                  <div class="lap-prog-fill" :style="{ width: Math.round((v.payPaid / v.payTotal) * 100) + '%' }"></div>
                </div>
                <div v-if="v.due" style="margin-top: 3px; color: #7a5c28;">⏰ Jatuh tempo {{ v.due }}</div>
              </div>

              <div class="lap-vdetails">
                <div v-if="v.pic">👤 PIC: <b>{{ v.pic }}</b></div>
                <div v-if="v.hp">📱 WA: <b>{{ v.hp }}</b></div>
                <div v-if="v.ig">📷 IG: <b>{{ v.ig }}</b></div>
                <div v-if="v.spec">✨ {{ v.spec }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 6: DOKUMEN NIKAH (1:1 with AdminTab) -->
        <div v-else-if="modelValue === 6" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-row-between">
              <span class="lap-hero-lbl">📄 Dokumen Nikah</span>
              <span class="lap-pdf-pill">📄 Export PDF</span>
            </div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: Math.round((docsDone / docItems.length) * 100) + '%' }"></div></div>
            <div class="lap-prog-meta"><span>{{ Math.round((docsDone / docItems.length) * 100) }}%</span><span>syarat lengkap</span></div>
            <div class="lap-bh-stats" style="grid-template-columns: repeat(3, 1fr);">
              <div><b>{{ docItems.length }}</b><span>Total Syarat</span></div>
              <div><b>{{ docsDone }}</b><span>Lengkap</span></div>
              <div><b style="color: #F0E6CB;">{{ docItems.length - docsDone }}</b><span>Belum</span></div>
            </div>
          </div>
          <button
            v-for="d in docItems" :key="d.id" type="button"
            class="lap-card lap-row-between lap-clickable"
            @click="d.done = !d.done"
          >
            <span class="lap-card-title">{{ d.name }}</span>
            <span class="lap-status" :class="d.done ? 'st-ok' : 'st-warn'">
              {{ d.done ? '✓ Lengkap' : 'Belum' }}
            </span>
          </button>
        </div>

        <!-- 7: MAHAR & SESERAHAN (1:1 with GiftsTab) -->
        <div v-else-if="modelValue === 7" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-row-between">
              <span class="lap-hero-lbl">💍 Mahar &amp; Seserahan</span>
              <span class="lap-pdf-pill">📄 Export PDF</span>
            </div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: giftsPct + '%' }"></div></div>
            <div class="lap-prog-meta"><span>{{ giftsPct }}%</span><span>persiapan selesai</span></div>
            <div class="lap-bh-stats" style="grid-template-columns: repeat(3, 1fr);">
              <div><b>{{ giftsReady }}</b><span>Sudah Dibeli</span></div>
              <div><b>{{ giftItems.length - giftsReady }}</b><span>Belum Dibeli</span></div>
              <div><b style="color: #F0E6CB;">Rp18,5jt</b><span>Total Nilai</span></div>
            </div>
          </div>

          <div class="lap-chips">
            <button
              v-for="gt in ['all', 'Mahar', 'Seserahan']" :key="gt" type="button"
              class="lap-chip" :class="{ active: giftFilter === gt }"
              @click="giftFilter = gt"
            >
              {{ gt === 'all' ? 'Semua' : gt === 'Mahar' ? '💍 Mahar' : '🎁 Seserahan' }}
            </button>
          </div>

          <button
            v-for="g in filteredGifts" :key="g.id" type="button"
            class="lap-card lap-row-between lap-clickable"
            @click="g.ready = !g.ready"
          >
            <div class="lap-left">
              <div class="lap-kicker">{{ g.type }}</div>
              <div class="lap-card-title">{{ g.name }}</div>
            </div>
            <span class="lap-status" :class="g.ready ? 'st-ok' : 'st-warn'">
              {{ g.ready ? '✓ Siap' : 'Proses' }}
            </span>
          </button>
        </div>

        <!-- 8: HOME (1:1 with HomeTab.vue) -->
        <div v-else-if="modelValue === 8" class="lap-stack">
          <!-- 1. Hero -->
          <div class="lap-hero-card lap-hm-hero">
            <div class="lap-hm-left">
              <div class="lap-hero-lbl">Hari Bahagia</div>
              <div class="lap-script-name">Raka &amp; Dinda</div>
              <div class="lap-hm-date">Minggu, 21 Mar 2027</div>
              <div class="lap-hm-sub">08.00 – 14.00 · Akad &amp; Resepsi</div>
            </div>
            <div class="lap-hm-count">
              <b>112</b>
              <span>hari lagi</span>
            </div>
          </div>

          <!-- 2. Kolaborasi Pasangan -->
          <button type="button" class="lap-card lap-row-between lap-clickable" @click="$emit('update:modelValue', 9)">
            <div class="lap-row-ico">
              <span class="lap-heart-ico">♥</span>
              <div>
                <div class="lap-card-title">Pasangan Aktif</div>
                <div class="lap-muted">Terhubung dengan Dinda</div>
              </div>
            </div>
            <span class="lap-plum">›</span>
          </button>

          <!-- 3. Perlu Perhatian -->
          <div class="lap-kicker">Perlu Perhatian</div>
          <div class="lap-card">
            <div class="lap-muted" style="color: #2b5010;">✨ Aman! Tidak ada yang mendesak — persiapan masih di jalurnya.</div>
          </div>

          <!-- 4. Aktivitas Hari Ini -->
          <div class="lap-card">
            <div class="lap-card-title">Aktivitas Hari Ini</div>
            <div class="lap-muted lap-mt-1">Tidak ada jadwal khusus hari ini. Nikmati harimu ☕</div>
          </div>

          <!-- 5. Deadline Terdekat -->
          <div class="lap-card">
            <div class="lap-card-title" style="margin-bottom: 5px;">Deadline Terdekat</div>
            <div class="lap-hm-dl lap-clickable" @click="$emit('update:modelValue', 0)">
              <span class="lap-tl-date">25 Jan</span>
              <span class="lap-src-tag" style="color: #B32E33; background: rgba(179,46,51,0.1);">Budget</span>
              <span class="lap-dl-lbl">Termin 2 Catering</span>
              <span class="lap-dl-soon">Rp15jt ›</span>
            </div>
            <div class="lap-hm-dl lap-clickable" @click="$emit('update:modelValue', 2)">
              <span class="lap-tl-date">10 Feb</span>
              <span class="lap-src-tag" style="color: #7a5c28; background: rgba(205,159,101,0.18);">Checklist</span>
              <span class="lap-dl-lbl">Urus N1–N4 KUA</span>
              <span class="lap-muted">H-39 ›</span>
            </div>
          </div>

          <!-- 6. Progress Persiapan -->
          <div class="lap-card">
            <div class="lap-row-between">
              <span class="lap-card-title">Progress Persiapan</span>
              <b class="lap-plum">68%</b>
            </div>
            <div class="lap-prog-track dark"><div class="lap-prog-fill" style="width: 68%"></div></div>
            <div class="lap-hm-bars">
              <button type="button" class="lap-hm-bar" @click="$emit('update:modelValue', 2)">
                <div class="lap-row-between"><span>Checklist</span><b>21/31 · 68%</b></div>
                <div class="lap-prog-track dark"><div class="lap-prog-fill" style="width: 68%"></div></div>
              </button>
              <button type="button" class="lap-hm-bar" @click="$emit('update:modelValue', 5)">
                <div class="lap-row-between"><span>Vendor</span><b>4/6 · 67%</b></div>
                <div class="lap-prog-track dark"><div class="lap-prog-fill" style="width: 67%; background: #0A1D4B;"></div></div>
              </button>
            </div>
          </div>

          <!-- 7. Budget + Tabungan -->
          <div class="lap-grid-2">
            <button type="button" class="lap-card lap-clickable" @click="$emit('update:modelValue', 0)">
              <div class="lap-card-title">💰 Budget</div>
              <div class="lap-stat-num">Rp114,5jt</div>
              <div class="lap-muted">dibayar 61%</div>
            </button>
            <button type="button" class="lap-card lap-clickable" @click="$emit('update:modelValue', 1)">
              <div class="lap-card-title">🏦 Tabungan</div>
              <div class="lap-stat-num" style="color: #2b5010;">Rp96,0jt</div>
              <div class="lap-muted">target Rp150jt</div>
            </button>
          </div>

          <!-- 8. Tamu + Vendor -->
          <div class="lap-grid-2">
            <button type="button" class="lap-card lap-clickable" @click="$emit('update:modelValue', 3)">
              <div class="lap-card-title">👥 Tamu</div>
              <div class="lap-stat-num">150 <small style="font-size: 9px; font-weight: 400;">org</small></div>
              <div class="lap-muted">🟢 100 · 🟡 32</div>
            </button>
            <button type="button" class="lap-card lap-clickable" @click="$emit('update:modelValue', 5)">
              <div class="lap-card-title">🤝 Vendor</div>
              <div class="lap-stat-num">4 <small style="font-size: 9px; font-weight: 400;">/ 6 kat</small></div>
              <div class="lap-muted">3 dipakai · 1 dipertimbangkan</div>
            </button>
          </div>

          <!-- 9. Insight & Rekomendasi -->
          <div class="lap-card">
            <div class="lap-card-title">💡 Insight &amp; Rekomendasi</div>
            <div class="lap-muted lap-mt-1">✨ Finalisasi pilihan WO sebelum technical meeting bulan depan.</div>
          </div>
        </div>

        <!-- 10: RUNDOWN HARI H (1:1 with RundownTab + MobileRundownList) -->
        <div v-else-if="modelValue === 10" class="lap-stack">
          <div class="lap-hero-card">
            <div class="lap-row-between">
              <span class="lap-hero-lbl">⏱ Rundown Acara Hari H</span>
            </div>
            <div class="lap-chips" style="margin-top: 6px;">
              <span class="lap-pdf-pill">📄 Export PDF</span>
              <span class="lap-pdf-pill">📲 Salin WA</span>
            </div>
            <div class="lap-prog-track"><div class="lap-prog-fill" :style="{ width: rundownPct + '%' }"></div></div>
            <div class="lap-prog-meta"><span>{{ rundownPct }}%</span><span>kegiatan selesai</span></div>
            <div class="lap-bh-stats" style="grid-template-columns: repeat(3, 1fr);">
              <div><b>{{ rundownItems.length }}</b><span>Kegiatan</span></div>
              <div><b>3</b><span>Sesi Acara</span></div>
              <div><b style="color: #F0E6CB;">07–14</b><span>Jam</span></div>
            </div>
          </div>

          <div class="lap-chips">
            <button
              v-for="s in ['all', 'Persiapan', 'Akad Nikah', 'Resepsi']" :key="s" type="button"
              class="lap-chip" :class="{ active: rundownSesi === s }"
              @click="rundownSesi = s"
            >
              {{ s === 'all' ? 'Semua' : s }}
            </button>
          </div>

          <button
            v-for="r in filteredRundown" :key="r.id" type="button"
            class="lap-card lap-tl-row lap-clickable"
            @click="r.done = !r.done"
          >
            <span class="lap-rd-time">{{ r.time }}</span>
            <div class="lap-tl-body">
              <div class="lap-card-title" :style="r.done ? 'text-decoration: line-through; color: #9C7575;' : ''">{{ r.title }}</div>
              <div class="lap-muted">{{ r.sesi }} · {{ r.pic }}</div>
            </div>
            <span class="lap-status" :class="r.done ? 'st-ok' : 'st-warn'">
              {{ r.done ? '✓' : '⏳' }}
            </span>
          </button>
        </div>

        <!-- 9: KOLABORASI -->
        <div v-else class="lap-stack">
          <div class="lap-card lap-card-open">
            <div class="lap-row-between">
              <span class="lap-kicker">Kolaborasi Pasangan</span>
              <span class="lap-status st-ok">● Realtime</span>
            </div>
            <div class="lap-card-title lap-mt-1">Raka &amp; Dinda Terhubung</div>
            <div class="lap-muted lap-mt-1">Semua perubahan tamu, budget, &amp; checklist langsung tersinkron di HP berdua.</div>
          </div>
          <div class="lap-card">
            <div class="lap-card-title">Aktivitas Terbaru</div>
            <ul class="lap-act-list">
              <li>• Raka menandai <b>Booking Venue</b> selesai</li>
              <li>• Dinda menambah tamu <b>Ibu Ratna &amp; Bpk. Bambang (2 org)</b></li>
              <li>• Raka mencatat setoran <b>+Rp3,0jt</b></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom Nav Bar + iOS Home Indicator -->
      <div class="lap-bnav-wrap">
        <div class="lap-bnav">
          <button
            v-for="nav in bottomNavs" :key="nav.tabIdx" type="button"
            class="lap-bnav-btn" :class="{ active: modelValue === nav.tabIdx }"
            @click="$emit('update:modelValue', nav.tabIdx)"
          >
            <span class="lap-bnav-ico">{{ nav.icon }}</span>
            <span>{{ nav.label }}</span>
          </button>
        </div>
        <div class="lap-home-bar"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import BrandLogo from './BrandLogo.vue'

defineProps({
  modelValue: { type: Number, default: 3 },
})
defineEmits(['update:modelValue'])

const bottomNavs = [
  { tabIdx: 8, icon: '🏠', label: 'Home' },
  { tabIdx: 3, icon: '👥', label: 'Tamu' },
  { tabIdx: 5, icon: '🤝', label: 'Vendor' },
  { tabIdx: 0, icon: '💰', label: 'Budget' },
  { tabIdx: 1, icon: '🏦', label: 'Tabungan' },
]

// Budget state (1:1 with BudgetTab + MobileBudgetList)
const budgetView = ref('table')
const budgetFilter = ref('all')
const expandedBudget = ref(1)
const budgetPaidPct = 61
const budgetItems = ref([
  {
    id: 1, item: 'Dapur Nusantara (Catering)', origin: 'Dari Vendor', originType: 'vendor',
    aktual: 'Rp45,5jt', dibayar: 'Rp20,0jt', pct: 44, tempo: '14 Jul', lunas: false, selisih: 'Hemat Rp2,5jt',
    termins: [
      { label: 'DP 1', date: '01 Jun', amount: 'Rp20,0jt', paid: true },
      { label: 'Pelunasan', date: '14 Jul', amount: 'Rp25,5jt', paid: false },
    ],
  },
  {
    id: 2, item: 'The Grand Ballroom', origin: 'Dari Vendor', originType: 'vendor',
    aktual: 'Rp30,0jt', dibayar: 'Rp15,0jt', pct: 50, tempo: '05 Agu', lunas: false, selisih: '',
    termins: [
      { label: 'Booking Fee', date: '15 Mei', amount: 'Rp15,0jt', paid: true },
      { label: 'Pelunasan', date: '05 Agu', amount: 'Rp15,0jt', paid: false },
    ],
  },
  {
    id: 3, item: 'Cerita Senja Photo', origin: 'Dari Vendor', originType: 'vendor',
    aktual: 'Rp9,5jt', dibayar: 'Rp9,5jt', pct: 100, tempo: '', lunas: true, selisih: 'Hemat Rp500rb',
    termins: [{ label: 'Lunas', date: '10 Jun', amount: 'Rp9,5jt', paid: true }],
  },
  {
    id: 4, item: 'Mahar & Cincin Nikah', origin: 'Dari Mahar', originType: 'gift',
    aktual: 'Rp12,0jt', dibayar: 'Rp12,0jt', pct: 100, tempo: '', lunas: true, selisih: '',
    termins: [{ label: 'Tunai', date: '20 Mei', amount: 'Rp12,0jt', paid: true }],
  },
])
const budgetSchedule = [
  { id: 1, date: '14 Jul', item: 'Dapur Nusantara', termin: 'Pelunasan Termin 2', amount: 'Rp25,5jt' },
  { id: 2, date: '05 Agu', item: 'The Grand Ballroom', termin: 'Pelunasan Venue', amount: 'Rp15,0jt' },
  { id: 3, date: '20 Agu', item: 'Busana Keluarga', termin: 'Pelunasan Jahit', amount: 'Rp4,5jt' },
]
const filteredBudget = computed(() =>
  budgetItems.value.filter(b => {
    if (budgetFilter.value === 'all') return true
    if (budgetFilter.value === 'lunas') return b.lunas
    if (budgetFilter.value === 'belum') return !b.lunas && b.pct === 0
    return !b.lunas && b.pct > 0
  })
)

// Tabungan state (1:1 with FinanceTab)
const savingFilter = ref('all')
const savings = [
  { id: 1, title: 'Setoran rutin bulan ini', date: 'Hari ini', side: 'pria', type: 'masuk', sideLabel: 'Mempelai Pria', amount: 'Rp3,0jt' },
  { id: 2, title: 'Bonus tahunan', date: '3 hari lalu', side: 'wanita', type: 'masuk', sideLabel: 'Mempelai Wanita', amount: 'Rp8,5jt' },
  { id: 3, title: 'DP 1 Catering Nusantara', date: '10 hari lalu', side: 'pria', type: 'keluar', sideLabel: 'Dari Tabungan', amount: 'Rp8,5jt' },
  { id: 4, title: 'Tabungan bersama', date: '12 hari lalu', side: 'pria', type: 'masuk', sideLabel: 'Mempelai Pria', amount: 'Rp5,0jt' },
]
const filteredSavings = computed(() =>
  savings.filter(t => {
    if (savingFilter.value === 'all') return true
    if (savingFilter.value === 'masuk' || savingFilter.value === 'keluar') return t.type === savingFilter.value
    return t.side === savingFilter.value
  })
)

// Checklist state
const checklistQuery = ref('')
const checklistFilter = ref('all')
const checklistItems = ref([
  { id: 1, title: 'Booking venue akad & resepsi', due: 'H-180', done: true },
  { id: 2, title: 'Pilih vendor catering & test food', due: 'H-150', done: true },
  { id: 3, title: 'Booking dokumentasi & MUA', due: 'H-120', done: true },
  { id: 4, title: 'Fitting busana pengantin', due: 'H-90', done: false },
  { id: 5, title: 'Sebar undangan digital & cetak', due: 'H-45', done: false },
  { id: 6, title: 'Urus berkas KUA (N1–N4)', due: 'H-30', done: false },
  { id: 7, title: 'Technical meeting & gladi resik', due: 'H-7', done: false },
])
const checklistDone = computed(() => checklistItems.value.filter(c => c.done).length)
const checklistPct = computed(() => Math.round((checklistDone.value / checklistItems.value.length) * 100))
const filteredChecklist = computed(() => {
  const q = checklistQuery.value.trim().toLowerCase()
  return checklistItems.value.filter(c => {
    const fMatch = checklistFilter.value === 'all' ? true : checklistFilter.value === 'done' ? c.done : !c.done
    return fMatch && c.title.toLowerCase().includes(q)
  })
})

// Tamu state
const guestQuery = ref('')
const guestRelFilter = ref('all')
const guestKehFilter = ref('all')
const guestStatOpen = ref(false)
const expandedGuest = ref(null)
const guestRelasiChips = [
  { id: 'all', label: 'Semua Relasi' },
  { id: 'pria', label: '👨 Pihak Pria' },
  { id: 'wanita', label: '👩 Pihak Wanita' },
  { id: 'cpp', label: 'Kel. Pria' },
  { id: 'teman_pria', label: 'Tmn. Pria' },
  { id: 'tetangga_pria', label: 'Ttg. Pria' },
  { id: 'cpw', label: 'Kel. Wanita' },
  { id: 'teman_wanita', label: 'Tmn. Wanita' },
  { id: 'tetangga_wanita', label: 'Ttg. Wanita' },
  { id: 'lainnya', label: 'Lainnya' },
]
const guests = ref([
  { id: 1, nama: 'Bpk. Hendra Wijaya & Kel.', jumlah: 4, side: 'pria', relasi: 'cpp', badge: 'Kel. Pria', badgeBg: '#0A1D4B', kehadiran: 'hadir', undangan: 'Akad & Resepsi', tags: ['⭐'], note: 'Meja keluarga inti' },
  { id: 2, nama: 'Ibu Ratna & Bpk. Bambang', jumlah: 2, side: 'pria', relasi: 'cpp', badge: 'Kel. Pria', badgeBg: '#0A1D4B', kehadiran: 'hadir', undangan: 'Akad & Resepsi', tags: ['⭐', '🏨'], note: 'Menginap: 1 kamar' },
  { id: 3, nama: 'Arif Pratama & Pasangan', jumlah: 2, side: 'pria', relasi: 'teman_pria', badge: 'Tmn. Pria', badgeBg: '#1E4682', kehadiran: 'belum', undangan: 'Resepsi', tags: [], note: '' },
  { id: 4, nama: 'Bpk. Santoso (Ketua RT)', jumlah: 2, side: 'pria', relasi: 'tetangga_pria', badge: 'Ttg. Pria', badgeBg: '#3D6A9E', kehadiran: 'hampers', undangan: 'Akad & Resepsi', tags: [], note: 'Kirim hampers H-2' },
  { id: 5, nama: 'Ibu Dewi & Keluarga', jumlah: 4, side: 'wanita', relasi: 'cpw', badge: 'Kel. Wanita', badgeBg: '#B32E33', kehadiran: 'hadir', undangan: 'Akad & Resepsi', tags: ['🧓'], note: 'Butuh kursi dekat panggung' },
  { id: 6, nama: 'Nadia Putri', jumlah: 2, side: 'wanita', relasi: 'teman_wanita', badge: 'Tmn. Wanita', badgeBg: '#810100', kehadiran: 'tidak', undangan: 'Resepsi', tags: [], note: 'Berhalangan hadir (luar kota)' },
  { id: 7, nama: 'Ibu Sri Wahyuni', jumlah: 2, side: 'wanita', relasi: 'tetangga_wanita', badge: 'Ttg. Wanita', badgeBg: '#9E4756', kehadiran: 'hadir', undangan: 'Akad & Resepsi', tags: [], note: '' },
  { id: 8, nama: 'Bpk. Agus (Rekan Kantor)', jumlah: 2, side: null, relasi: 'lainnya', badge: 'Lainnya', badgeBg: '#3A2A2A', kehadiran: 'belum', undangan: 'Resepsi', tags: [], note: '' },
])
const filteredGuests = computed(() => {
  const q = guestQuery.value.trim().toLowerCase()
  return guests.value.filter(g => {
    const relMatch = guestRelFilter.value === 'all'
      ? true
      : (guestRelFilter.value === 'pria' || guestRelFilter.value === 'wanita')
        ? g.side === guestRelFilter.value
        : g.relasi === guestRelFilter.value
    return relMatch &&
      (guestKehFilter.value === 'all' || g.kehadiran === guestKehFilter.value) &&
      g.nama.toLowerCase().includes(q)
  })
})
const totalGuestOrang = computed(() => guests.value.reduce((s, g) => s + g.jumlah, 0))
const guestHadirOrang = computed(() => guests.value.filter(g => g.kehadiran === 'hadir').reduce((s, g) => s + g.jumlah, 0))
const belumCount = computed(() => guests.value.filter(g => g.kehadiran === 'belum').length)
const rsvpPct = computed(() => Math.round(((guests.value.length - belumCount.value) / guests.value.length) * 100))

const KEH_CYCLE = ['belum', 'hadir', 'hampers', 'tidak']
function cycleKehadiran(g) {
  const idx = KEH_CYCLE.indexOf(g.kehadiran)
  g.kehadiran = KEH_CYCLE[(idx + 1) % KEH_CYCLE.length]
}
function kehadiranLabel(k) {
  return { belum: 'Belum Konfirmasi', hadir: 'Hadir', hampers: 'Kirim Hampers', tidak: 'Tidak Hadir' }[k] || 'Belum'
}

// Timeline state
const timelineCat = ref('Semua')
const timelineItems = [
  { id: 1, date: '14 Jul', title: 'DP Catering Nusantara', cat: 'Pembayaran', meta: 'Rp15jt' },
  { id: 2, date: '20 Jul', title: 'Urus Surat N1–N4 KUA', cat: 'Checklist', meta: 'H-30' },
  { id: 3, date: '05 Agu', title: 'Pelunasan The Grand Ballroom', cat: 'Vendor', meta: 'Rp15jt' },
  { id: 4, date: '18 Agu', title: 'Fitting Busana Pengantin', cat: 'Checklist', meta: 'H-14' },
  { id: 5, date: '25 Agu', title: 'Konfirmasi Final RSVP Tamu', cat: 'Checklist', meta: 'H-7' },
]
const filteredTimeline = computed(() =>
  timelineItems.filter(t => timelineCat.value === 'Semua' || t.cat === timelineCat.value)
)

// Vendor state (rich, matches MobileVendorList)
const vendorQuery = ref('')
const vendorCat = ref('all')
const vendorFilter = ref('all')
const expandedVendor = ref(1)
const vendorCats = [
  { id: 'all', ico: '✨', label: 'Semua' },
  { id: 'venue', ico: '🏛️', label: 'Venue' },
  { id: 'catering', ico: '🍽️', label: 'Catering' },
  { id: 'fotografer', ico: '📸', label: 'Dokumentasi' },
  { id: 'mua', ico: '💄', label: 'MUA' },
  { id: 'dekor', ico: '🌸', label: 'Dekorasi' },
]
const vendors = ref([
  {
    id: 1, cat: 'venue', catLabel: 'Venue', ico: '🏛️',
    name: 'The Grand Ballroom', paket: 'All-In Ballroom',
    status: 'dipakai', priceNum: 30000000, price: 'Rp 30.000.000', tipeHarga: 'Paket',
    payTotal: 30000000, payPaid: 15000000, payPaidStr: 'Rp 15.000.000', paySisa: 'Rp 15.000.000', due: '05 Agu',
    pic: 'Pak Hendra', hp: '0812-8890-1122', ig: '@grandballroom.id', spec: 'Kapasitas 400 pax · Include Sound & MC',
  },
  {
    id: 2, cat: 'catering', catLabel: 'Catering', ico: '🍽️',
    name: 'Dapur Nusantara', paket: 'Prasmanan Nusantara',
    status: 'dipakai', priceNum: 45500000, price: 'Rp 45.500.000', tipeHarga: 'Rp 130rb × 350 pax',
    payTotal: 45500000, payPaid: 20000000, payPaidStr: 'Rp 20.000.000', paySisa: 'Rp 25.500.000', due: '14 Jul',
    pic: 'Bu Sari', hp: '0813-4455-7788', ig: '@dapurnusantara.catering', spec: 'Buffet + 3 Stall · Waiter 6 Jam',
  },
  {
    id: 3, cat: 'fotografer', catLabel: 'Dokumentasi', ico: '📸',
    name: 'Cerita Senja Photo', paket: 'Akad & Resepsi',
    status: 'dipakai', priceNum: 9500000, price: 'Rp 9.500.000', tipeHarga: 'Paket',
    payTotal: 9500000, payPaid: 9500000, payPaidStr: 'Rp 9.500.000', paySisa: 'Rp 0', due: '',
    pic: 'Mas Dimas', hp: '0856-1122-3344', ig: '@ceritasenja.photo', spec: '2 Fotografer + 1 Videografer · Include Prewed',
  },
  {
    id: 4, cat: 'dekor', catLabel: 'Dekorasi', ico: '🌸',
    name: 'Bloom & Co. Decor', paket: 'Rustic Burgundy',
    status: 'included', includedFrom: 'Venue', priceNum: 0, price: 'Rp 0', tipeHarga: 'Included',
    payTotal: 0, payPaid: 0, payPaidStr: '', paySisa: '', due: '',
    pic: 'Mba Clara', hp: '0819-7766-5544', ig: '@bloomco.decor', spec: 'Pelaminan 8m + Taman + Welcome Gate',
  },
  {
    id: 5, cat: 'mua', catLabel: 'MUA', ico: '💄',
    name: 'Ayla Makeup Artist', paket: 'Bridal + 2 Ibu',
    status: 'dipertimbangkan', priceNum: 8000000, price: 'Rp 8.000.000', tipeHarga: 'Paket',
    payTotal: 0, payPaid: 0, payPaidStr: '', paySisa: '', due: '',
    pic: 'Kak Ayla', hp: '0812-3344-9900', ig: '@ayla.mua', spec: 'Free Retouch Resepsi + Melati Segar',
  },
])
const filteredVendors = computed(() => {
  const q = vendorQuery.value.trim().toLowerCase()
  return vendors.value.filter(v =>
    (vendorCat.value === 'all' || v.cat === vendorCat.value) &&
    (vendorFilter.value === 'all' || v.status === vendorFilter.value) &&
    (v.name.toLowerCase().includes(q) || (v.paket || '').toLowerCase().includes(q))
  )
})
const vendorDecided = computed(() => vendors.value.filter(v => v.status === 'dipakai' || v.status === 'included').length)
const vendorPct = computed(() => Math.round((vendorDecided.value / 6) * 100))
const vendorDipakaiCount = computed(() => vendors.value.filter(v => v.status === 'dipakai').length)
const vendorTotalBiaya = computed(() => {
  const sum = vendors.value.filter(v => v.status === 'dipakai').reduce((s, v) => s + v.priceNum, 0)
  return 'Rp ' + (sum / 1000000).toFixed(1).replace('.', ',') + 'jt'
})
const VSTATUS_CYCLE = ['dipakai', 'dipertimbangkan', 'batal']
function cycleVendorStatus(v) {
  const i = VSTATUS_CYCLE.indexOf(v.status)
  v.status = VSTATUS_CYCLE[(i + 1) % VSTATUS_CYCLE.length]
}
function vendorStatusShort(s) {
  return { dipakai: '✓ Dipakai', dipertimbangkan: '⭐ Dipertimbangkan', included: '🔗 Included', batal: '○ Belum Dipilih' }[s] || s
}
function vendorHeroBucketLabel(s) {
  const cnt = s === 'all' ? '' : vendors.value.filter(v => v.status === s).length + ' '
  return {
    all: 'Semua',
    dipakai: cnt + 'Dipakai',
    included: cnt + 'Included',
    dipertimbangkan: cnt + 'Dipertimbangkan',
    batal: cnt + 'Belum Dipilih',
  }[s] || s
}

// Dokumen Nikah state
const docItems = ref([
  { id: 1, name: 'N1 — Surat Pengantar Nikah', done: true },
  { id: 2, name: 'KTP & Kartu Keluarga', done: true },
  { id: 3, name: 'Akta Kelahiran', done: true },
  { id: 4, name: 'Pas Foto 2×3 & 4×6', done: true },
  { id: 5, name: 'Surat Numpang Nikah', done: false },
  { id: 6, name: 'Sertifikat Imunisasi TT', done: false },
])
const docsDone = computed(() => docItems.value.filter(d => d.done).length)

// Mahar & Seserahan state
const giftFilter = ref('all')
const giftItems = ref([
  { id: 1, type: 'Mahar', name: 'Alat Salat & Logam Mulia 10gr', ready: true },
  { id: 2, type: 'Seserahan', name: 'Kain Batik & Kebaya (7 Box)', ready: true },
  { id: 3, type: 'Seserahan', name: 'Kosmetik & Parfum', ready: false },
  { id: 4, type: 'Seserahan', name: '300 pcs Pouch Custom (Souvenir)', ready: false },
])
const giftsReady = computed(() => giftItems.value.filter(g => g.ready).length)
const giftsPct = computed(() => Math.round((giftsReady.value / giftItems.value.length) * 100))
const filteredGifts = computed(() =>
  giftItems.value.filter(g => giftFilter.value === 'all' || g.type === giftFilter.value)
)

// Rundown Hari H state
const rundownSesi = ref('all')
const rundownItems = ref([
  { id: 1, time: '07.00', sesi: 'Persiapan', title: 'Make Up & Busana Pengantin', pic: 'MUA & WO', done: true },
  { id: 2, time: '08.00', sesi: 'Akad Nikah', title: 'Prosesi Akad & Ijab Qabul', pic: 'Penghulu & MC', done: true },
  { id: 3, time: '09.30', sesi: 'Akad Nikah', title: 'Sungkeman & Foto Keluarga', pic: 'WO & Fotografer', done: false },
  { id: 4, time: '11.00', sesi: 'Resepsi', title: 'Kirab Pengantin & Salam Tamu', pic: 'MC & Catering', done: false },
  { id: 5, time: '13.30', sesi: 'Resepsi', title: 'Ramah Tamah & Penutup', pic: 'WO', done: false },
])
const rundownDone = computed(() => rundownItems.value.filter(r => r.done).length)
const rundownPct = computed(() => Math.round((rundownDone.value / rundownItems.value.length) * 100))
const filteredRundown = computed(() =>
  rundownItems.value.filter(r => rundownSesi.value === 'all' || r.sesi === rundownSesi.value)
)
</script>

<style scoped>
.lap-phone {
  position: relative;
  width: 248px;
  border-radius: 40px;
  background: linear-gradient(145deg, #2C1016, #1A070A);
  padding: 9px;
  box-shadow:
    inset 0 0 0 1.5px rgba(255, 255, 255, 0.14),
    0 28px 60px -18px rgba(36, 8, 8, 0.45);
  font-family: 'Jost', system-ui, sans-serif;
  color: #240808;
}

.lap-shell {
  overflow: hidden;
  border-radius: 33px;
  background: #EDEBDD;
  display: flex;
  flex-direction: column;
}

/* Realistic iOS status bar + Dynamic Island */
.lap-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px 4px;
  background: #FFFEF9;
  color: #240808;
}
.lap-time { font-size: 10px; font-weight: 700; letter-spacing: 0.02em; }
.lap-island {
  width: 64px;
  height: 16px;
  border-radius: 999px;
  background: #140508;
}
.lap-sys { display: flex; align-items: center; gap: 4px; }

.lap-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px 8px;
  background: #FFFEF9;
  border-bottom: 1px solid #DDD0C4;
}
.lap-brand {
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: 'Cormorant Garamond', serif;
  font-size: 13.5px;
  font-weight: 700;
  color: #6E151A;
}
.lap-hdr-actions { display: flex; align-items: center; gap: 5px; }
.lap-hdr-ico {
  width: 20px; height: 20px;
  border-radius: 7px;
  border: 1px solid #DDD0C4;
  background: #EDEBDD;
  color: #6E151A;
  font-size: 10px;
  font-weight: 700;
  display: grid;
  place-items: center;
}

/* Scrollable viewport with hidden desktop scrollbar */
.lap-scroll {
  height: 400px;
  overflow-y: auto;
  padding: 9px;
  background: #EDEBDD;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.lap-scroll::-webkit-scrollbar { display: none; }

.lap-stack { display: flex; flex-direction: column; gap: 7px; }

.lap-hero-card {
  background: linear-gradient(135deg, #6E151A, #810100);
  color: #FFFEF9;
  border-radius: 14px;
  padding: 10px 11px;
}
.lap-hero-lbl { font-size: 9px; text-transform: uppercase; letter-spacing: 0.07em; color: rgba(240, 230, 203, 0.88); }
.lap-hero-val { font-family: 'Cormorant Garamond', serif; font-size: 19px; font-weight: 700; color: #F0E6CB; line-height: 1.15; margin-top: 2px; }
.lap-hero-val small { font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 400; color: rgba(255, 255, 255, 0.78); }
.lap-hero-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  font-size: 10px;
}
.lap-hero-row span { display: block; color: rgba(255, 255, 255, 0.65); font-size: 8.5px; }
.lap-right { text-align: right; }
.lap-left { text-align: left; }

.lap-tamu-nums {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
  text-align: center;
}
.lap-tamu-nums > div { flex: 1; }
.lap-tamu-nums b { display: block; font-family: 'Cormorant Garamond', serif; font-size: 17px; font-weight: 700; line-height: 1; color: #fff; }
.lap-tamu-nums b.text-gold { color: #F0E6CB; }
.lap-tamu-nums span { font-size: 8.5px; color: rgba(255, 255, 255, 0.75); }
.lap-sep { width: 1px; height: 22px; background: rgba(255, 255, 255, 0.2); }

.lap-script-name { font-family: 'Great Vibes', cursive; font-size: 18px; color: #F0E6CB; line-height: 1.1; margin-bottom: 3px; }

.lap-prog-track { height: 5px; border-radius: 100px; background: rgba(255, 255, 255, 0.2); overflow: hidden; margin-top: 7px; }
.lap-prog-track.dark { background: #EDEBDD; }
.lap-prog-fill { height: 100%; border-radius: 100px; background: #CD9F65; transition: width 0.25s ease; }
.lap-prog-meta { display: flex; justify-content: space-between; font-size: 9px; margin-top: 4px; color: rgba(255, 255, 255, 0.85); }

.lap-card {
  background: #FFFEF9;
  border: 1px solid #DDD0C4;
  border-radius: 12px;
  padding: 8px 10px;
  box-shadow: 0 1px 2px rgba(36, 8, 8, 0.04);
  width: 100%;
  text-align: left;
}
.lap-card-open { border-color: #CD9F65; }
.lap-clickable { cursor: pointer; transition: border-color 0.15s; }
.lap-clickable:hover { border-color: #CD9F65; }

.lap-card-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.lap-card-title { font-size: 10.5px; font-weight: 600; color: #240808; }
.lap-card-sub { display: flex; justify-content: space-between; font-size: 9px; color: #9C7575; margin-top: 4px; }
.lap-card-sub b { color: #6E151A; }
.lap-muted { font-size: 9px; color: #9C7575; }
.lap-plum { font-size: 10.5px; font-weight: 700; color: #6E151A; }
.lap-kicker { font-size: 8px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #9C7575; }
.lap-mt-1 { margin-top: 4px; }

.lap-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.lap-side-tag { display: inline-block; border-radius: 100px; padding: 1px 7px; font-size: 8px; font-weight: 700; color: #fff; }
.bg-pria { background: #0A1D4B; }
.bg-wanita { background: #B32E33; }
.lap-stat-num { font-family: 'Cormorant Garamond', serif; font-size: 15px; font-weight: 700; color: #6E151A; margin-top: 2px; line-height: 1.1; }
.lap-row-between { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.lap-plus { font-size: 10.5px; font-weight: 700; color: #2b5010; }
.lap-minus { font-size: 10.5px; font-weight: 700; color: #9c1f24; }
.lap-fh-btn {
  margin-top: 8px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(240, 230, 203, 0.35);
  border-radius: 100px;
  padding: 5px 10px;
  text-align: center;
  font-size: 9.5px;
  font-weight: 700;
  color: #F0E6CB;
}
.lap-pdf-pill {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(240, 230, 203, 0.35);
  border-radius: 100px;
  padding: 2px 7px;
  font-size: 8px;
  font-weight: 600;
  color: #F0E6CB;
  white-space: nowrap;
}
.lap-rd-time {
  width: 34px;
  flex: none;
  font-family: 'Cormorant Garamond', serif;
  font-size: 12px;
  font-weight: 700;
  color: #6E151A;
}

.lap-chips { display: flex; gap: 5px; overflow-x: auto; padding-bottom: 1px; scrollbar-width: none; }
.lap-chips::-webkit-scrollbar { display: none; }
.lap-chip {
  flex: 0 0 auto;
  border-radius: 100px;
  border: 1px solid #DDD0C4;
  background: #FFFEF9;
  color: #6E151A;
  padding: 3.5px 9px;
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.lap-chip.active { background: #6E151A; border-color: #6E151A; color: #fff; }

.lap-search {
  width: 100%;
  border-radius: 100px;
  border: 1px solid #DDD0C4;
  background: #FFFEF9;
  padding: 5.5px 11px;
  font-size: 10px;
  color: #240808;
  outline: none;
}
.lap-search:focus { border-color: #CD9F65; }
.lap-search::placeholder { color: #9C7575; }

/* Real MobileGuestList card layout */
.lap-mg-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 6px; cursor: pointer; }
.lap-mg-ident { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
.lap-mg-name { font-size: 11px; font-weight: 600; color: #240808; }
.lap-mg-pax { font-size: 9.5px; color: #9C7575; }
.lap-rel-badge { border-radius: 100px; padding: 1px 6px; font-size: 8px; font-weight: 600; color: #fff; }
.lap-tags { font-size: 9.5px; }
.lap-chev { font-size: 13px; color: #9C7575; line-height: 1; transition: transform 0.15s; }
.lap-chev.open { transform: rotate(180deg); color: #6E151A; }

.lap-mg-actions { display: flex; align-items: center; gap: 5px; margin-top: 6px; }
.lap-keh-sel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 100px;
  border: 1px solid #DDD0C4;
  padding: 3.5px 9px;
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
}
.lap-keh-arr { font-size: 8.5px; opacity: 0.7; }
.kh-belum { background: #EDE5E2; border-color: #ddc9c9; color: #6b4848; }
.kh-hadir { background: #EAF3DE; border-color: #bcd79a; color: #2b5010; }
.kh-hampers { background: #E3E8F2; border-color: #b9c6e0; color: #0A1D4B; }
.kh-tidak { background: #F8E8E8; border-color: #e8c6c6; color: #7a1a1a; }

.lap-mini-act {
  width: 24px; height: 22px;
  border-radius: 6px;
  border: 1px solid #DDD0C4;
  background: #EDEBDD;
  color: #6E151A;
  font-size: 10px;
  display: grid;
  place-items: center;
}

.lap-guest-detail {
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px dashed #DDD0C4;
  font-size: 9px;
  color: #9C7575;
}
.lap-guest-detail b { color: #6E151A; }
.lap-note { margin-top: 4px; background: #EDEBDD; border-radius: 6px; padding: 4px 7px; color: #240808; }

.lap-check-row { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.lap-cbx {
  width: 14px; height: 14px; flex: none; border-radius: 4px;
  border: 1.5px solid #9C7575; background: #fff;
  display: grid; place-items: center; font-size: 9px; font-weight: 700;
}
.lap-cbx.checked { background: #6E151A; border-color: #6E151A; color: #fff; }
.lap-check-lbl { flex: 1; font-size: 10px; font-weight: 500; color: #240808; }
.lap-check-lbl.done { color: #9C7575; text-decoration: line-through; }

.lap-tl-row { display: flex; align-items: center; gap: 8px; }
.lap-tl-date { width: 36px; flex: none; font-size: 9px; font-weight: 700; color: #6E151A; }
.lap-tl-body { flex: 1; min-width: 0; }

/* Vendor card styles (matches MobileVendorList) */
.lap-vstatus {
  flex: none;
  border-radius: 100px;
  border: 1px solid #DDD0C4;
  padding: 2px 7px;
  font-size: 8.5px;
  font-weight: 600;
  cursor: pointer;
}
.vs-dipakai { background: #EAF3DE; border-color: #bcd79a; color: #2b5010; }
.vs-dipertimbangkan { background: #F0E6CB; border-color: #dec994; color: #7a5c28; }
.vs-included { background: rgba(10, 29, 75, 0.1); border-color: rgba(10, 29, 75, 0.25); color: #0A1D4B; cursor: default; }
.vs-batal { background: #EDE5E2; border-color: #ddc9c9; color: #6b4848; }
.lap-vsub { font-size: 9px; color: #9C7575; margin-top: 2px; cursor: pointer; }
.lap-vcat { font-weight: 600; color: #6E151A; }
.lap-vprice-row { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; margin-top: 4px; cursor: pointer; }
.lap-vprice { font-family: 'Cormorant Garamond', serif; font-size: 13.5px; font-weight: 700; color: #6E151A; }
.lap-vinc {
  margin-top: 4px;
  display: inline-block;
  background: rgba(10, 29, 75, 0.08);
  color: #0A1D4B;
  border-radius: 6px;
  padding: 2px 6px;
  font-size: 8.5px;
  font-weight: 600;
}
.lap-vpay {
  background: #EDEBDD;
  border-radius: 8px;
  padding: 6px 8px;
  margin-bottom: 6px;
  font-size: 9px;
}
.lap-vdetails { display: flex; flex-direction: column; gap: 2.5px; font-size: 9px; color: #240808; }
.lap-vdetails b { color: #6E151A; font-weight: 600; }

/* HomeTab 1:1 styles */
.lap-hm-hero { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.lap-hm-left { min-width: 0; }
.lap-hm-date { font-size: 9.5px; font-weight: 600; color: rgba(255, 255, 255, 0.9); }
.lap-hm-sub { font-size: 8.5px; color: rgba(255, 255, 255, 0.72); margin-top: 1px; }
.lap-hm-count {
  flex: none;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(240, 230, 203, 0.3);
  border-radius: 10px;
  padding: 6px 9px;
  text-align: center;
}
.lap-hm-count b { display: block; font-family: 'Cormorant Garamond', serif; font-size: 19px; font-weight: 700; line-height: 1; color: #F0E6CB; }
.lap-hm-count span { font-size: 8px; color: rgba(255, 255, 255, 0.8); }
.lap-row-ico { display: flex; align-items: center; gap: 7px; }
.lap-heart-ico {
  width: 24px; height: 24px; border-radius: 8px;
  background: #F8E8E8; color: #B32E33;
  display: grid; place-items: center; font-size: 11px; flex: none;
}
.lap-alert-warn { border-left: 3px solid #CD9F65; }
.lap-hm-dl {
  display: flex; align-items: center; gap: 6px;
  padding: 4px 0; font-size: 9.5px;
  border-top: 1px dashed #DDD0C4;
}
.lap-dl-lbl { flex: 1; font-weight: 600; color: #240808; }
.lap-dl-soon { color: #B32E33; font-weight: 600; font-size: 8.5px; }
.lap-hm-bars { display: flex; flex-direction: column; gap: 6px; margin-top: 7px; }
.lap-hm-bar {
  background: none; border: none; padding: 0; width: 100%;
  text-align: left; cursor: pointer; font-size: 9.5px; color: #240808;
}
.lap-hm-bar b { color: #6E151A; font-size: 9px; }

/* Tamu 1:1 extras */
.lap-hero-chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; }
.lap-hchip {
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.9);
  padding: 2px 7px;
  font-size: 8px;
  font-weight: 600;
  cursor: pointer;
}
.lap-hchip.on { background: #F0E6CB; border-color: #F0E6CB; color: #6E151A; }
.lap-det-head {
  width: 100%; display: flex; align-items: center; justify-content: space-between;
  padding: 7px 10px; background: #FFFEF9; border: none; cursor: pointer;
  font-size: 9.5px; font-weight: 600; color: #6E151A;
}
.lap-det-body { padding: 0 9px 9px; border-top: 1px dashed #DDD0C4; padding-top: 7px; }
.lap-pihak-box { border-radius: 8px; padding: 6px 8px; font-size: 9px; }
.lap-pihak-box b { display: block; font-size: 9.5px; }
.lap-pihak-box span { color: #9C7575; font-size: 8.5px; }
.lap-pihak-box.pria { background: rgba(10, 29, 75, 0.06); border: 1px solid rgba(10, 29, 75, 0.15); }
.lap-pihak-box.pria b { color: #0A1D4B; }
.lap-pihak-box.wanita { background: rgba(179, 46, 51, 0.06); border: 1px solid rgba(179, 46, 51, 0.15); }
.lap-pihak-box.wanita b { color: #B32E33; }
.lap-ins-row { font-size: 9px; color: #240808; line-height: 1.4; padding: 1.5px 0; }
.lap-ins-row b { color: #6E151A; }

/* Compact Tamu overrides */
.lap-tamu-compact { gap: 5px; }
.lap-tamu-hero { padding: 8px 10px; }
.lap-tamu-hero .lap-tamu-nums b { font-size: 15px; }
.lap-tamu-compact .lap-search { padding: 4.5px 10px; font-size: 9.5px; }
.lap-tamu-compact .lap-chip { padding: 3px 8px; font-size: 8.5px; }
.lap-ins-card { padding: 7px 9px; }
.lap-guest-card { padding: 6.5px 8.5px; border-radius: 10px; }
.lap-guest-card .lap-mg-name { font-size: 10px; }
.lap-guest-card .lap-mg-pax { font-size: 8.5px; }
.lap-guest-card .lap-rel-badge { font-size: 7.5px; padding: 1px 5.5px; }
.lap-guest-card .lap-mg-actions { margin-top: 4.5px; gap: 4px; }
.lap-guest-card .lap-keh-sel { padding: 2.5px 8px; font-size: 8.5px; }
.lap-guest-card .lap-mini-act { width: 21px; height: 19px; font-size: 9px; }

/* Budget 1:1 styles */
.lap-bh-stats {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
  margin-top: 8px; padding-top: 7px; border-top: 1px solid rgba(255, 255, 255, 0.16);
  text-align: center;
}
.lap-bh-stats b { display: block; font-family: 'Cormorant Garamond', serif; font-size: 11.5px; font-weight: 700; color: #fff; line-height: 1.1; }
.lap-bh-stats span { font-size: 7.5px; color: rgba(255, 255, 255, 0.72); }
.lap-mb-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-top: 4px; cursor: pointer; }
.lap-origin-tag { border-radius: 4px; padding: 1px 5px; font-size: 7.5px; font-weight: 700; text-transform: uppercase; color: #fff; }
.orig-vendor { background: #0A1D4B; }
.orig-gift { background: #6E151A; }
.lap-selisih-tag { background: #EAF3DE; color: #2b5010; border-radius: 4px; padding: 1px 5px; font-size: 7.5px; font-weight: 700; }
.lap-mb-price { display: flex; align-items: center; justify-content: space-between; margin-top: 5px; cursor: pointer; }
.lap-due-pill { background: #F0E6CB; color: #7a5c28; border-radius: 100px; padding: 1.5px 6px; font-size: 8px; font-weight: 600; }
.lap-termin-row { display: flex; align-items: center; justify-content: space-between; font-size: 9px; padding: 2px 0; color: #240808; }
.lap-termin-manage {
  margin-top: 5px;
  padding-top: 5px;
  border-top: 1px dashed #DDD0C4;
  font-size: 9px;
  font-weight: 700;
  color: #6E151A;
  text-align: right;
}
.lap-bh-delta {
  display: inline-block;
  margin-top: 2px;
  background: rgba(234, 243, 222, 0.92);
  color: #2b5010;
  border-radius: 100px;
  padding: 0.5px 5px;
  font-size: 7px;
  font-weight: 700;
}
.lap-bh-insight {
  margin-top: 7px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 4px 7px;
  font-size: 8.5px;
  color: #F0E6CB;
}
.lap-add-pill {
  flex: none;
  background: #6E151A;
  color: #fff;
  border-radius: 100px;
  padding: 3.5px 8px;
  font-size: 8.5px;
  font-weight: 600;
  white-space: nowrap;
}
.lap-vhm-div { height: 1px; background: rgba(255,255,255,0.16); margin: 7px 0; }
.lap-vhm-next {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-top: 7px;
  font-size: 8px;
  color: rgba(240,230,203,0.9);
}
.lap-vhm-nchip {
  background: rgba(255,255,255,0.14);
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 100px;
  padding: 1.5px 6px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.lap-src-tag {
  border-radius: 4px;
  padding: 1px 4px;
  font-size: 7.5px;
  font-weight: 700;
  flex: none;
}

.lap-status { border-radius: 100px; padding: 2px 7px; font-size: 8px; font-weight: 600; display: inline-block; }
.st-ok { background: #EAF3DE; color: #2b5010; }
.st-warn { background: #F0E6CB; color: #7a5c28; }

.lap-act-list { margin-top: 5px; font-size: 9.5px; line-height: 1.55; color: #240808; }

.lap-bnav-wrap {
  background: #FFFEF9;
  border-top: 1px solid #DDD0C4;
  padding: 4px 4px 5px;
}
.lap-bnav {
  display: flex;
  align-items: center;
  justify-content: space-around;
}
.lap-bnav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px 6px;
  font-size: 8px;
  font-weight: 600;
  color: #9C7575;
}
.lap-bnav-btn.active { color: #6E151A; }
.lap-bnav-ico { font-size: 12px; line-height: 1; }
.lap-home-bar {
  width: 76px;
  height: 3.5px;
  border-radius: 999px;
  background: rgba(36, 8, 8, 0.2);
  margin: 4px auto 1px;
}
</style>
