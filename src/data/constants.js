export const WEDDING_DATE = '2026-12-20'

export const META = {
  cpp:             { label: 'Keluarga Pengantin Pria',   short: 'Kel. Pria',    side: 'pria',   group: 'Keluarga', color: '#7090C8', bg: '#0A1D4B', text: '#fff' },
  cpw:             { label: 'Keluarga Pengantin Wanita', short: 'Kel. Wanita',  side: 'wanita', group: 'Keluarga', color: '#F0A8A8', bg: '#B32E33', text: '#fff' },
  teman_pria:      { label: 'Teman Pengantin Pria',      short: 'Tmn. Pria',    side: 'pria',   group: 'Teman',    color: '#8AB0E6', bg: '#1E4682', text: '#fff' },
  teman_wanita:    { label: 'Teman Pengantin Wanita',    short: 'Tmn. Wanita',  side: 'wanita', group: 'Teman',    color: '#D08080', bg: '#810100', text: '#fff' },
  tetangga_pria:   { label: 'Tetangga Pengantin Pria',   short: 'Ttg. Pria',    side: 'pria',   group: 'Tetangga', color: '#A5C4EB', bg: '#3D6A9E', text: '#fff' },
  tetangga_wanita: { label: 'Tetangga Pengantin Wanita', short: 'Ttg. Wanita',  side: 'wanita', group: 'Tetangga', color: '#D89AA4', bg: '#9E4756', text: '#fff' },
  lainnya:         { label: 'Lainnya',                   short: 'Lainnya',      side: null,     group: 'Lainnya',  color: '#C4A8A8', bg: '#3A2A2A', text: '#E8D0D0' },
}

export const ORDER = ['cpp','teman_pria','tetangga_pria','cpw','teman_wanita','tetangga_wanita','lainnya']

// Kehadiran tamu — dipisah dari relasi (siapa dia) dan dari "diundang ke
// acara apa" (field undangan). "belum" = diundang, belum diputuskan —
// TETAP dihitung di statistik (sama kayak default lama), beda dari
// "tidak" yang eksplisit dikeluarkan.
export const KEHADIRAN_STATUS = {
  belum:   { label: 'Belum Konfirmasi', color: '#9C7575', bg: '#EDE5E2', text: '#6b4848' },
  hadir:   { label: 'Hadir',            color: '#3B6D11', bg: '#EAF3DE', text: '#2b5010' },
  tidak:   { label: 'Tidak Hadir',      color: '#B32E33', bg: '#F8E8E8', text: '#7a1a1a' },
  hampers: { label: 'Kirim Hampers',    color: '#0A1D4B', bg: '#E3E8F2', text: '#0A1D4B' },
}
export const KEHADIRAN_ORDER = ['belum', 'hadir', 'tidak', 'hampers']

// "Informasi Penting" tamu — chip multi-select di form Tambah/Ubah Tamu
// (progressive disclosure, section terpisah). Beberapa opsi punya field
// tambahan (lihat `detail`) yang cuma nongol kalau chip-nya aktif.
// CATATAN: ini baru struktur UI/form — belum ada kolom database & belum
// kepakai di perhitungan/statistik/dashboard manapun. Disengaja: tahap
// berikutnya baru nyambungin ke Business Logic (Perhitungan Orang,
// Audience Tamu, dst) tanpa perlu bongkar ulang form-nya.
// `phrase` dipakai Special Attention Card (GuestsTab) buat kalimat singular
// "N tamu {phrase}." pas cuma satu kategori yang kepakai.
export const INFORMASI_PENTING_OPTIONS = [
  { id: 'vip',         label: 'VIP',                   icon: '⭐', phrase: 'adalah tamu VIP' },
  { id: 'bayi',        label: 'Membawa Bayi',          icon: '👶', phrase: 'membawa bayi' },
  { id: 'lansia',      label: 'Lansia',                icon: '🧓', phrase: 'merupakan lansia' },
  { id: 'kursiRoda',   label: 'Kursi Roda',            icon: '♿', phrase: 'menggunakan kursi roda' },
  { id: 'tongkat',     label: 'Menggunakan Tongkat',   icon: '🦯', phrase: 'menggunakan tongkat' },
  { id: 'vegetarian',  label: 'Vegetarian',            icon: '🥗', phrase: 'vegetarian' },
  { id: 'vegan',       label: 'Vegan',                 icon: '🌱', phrase: 'vegan' },
  { id: 'alergi',      label: 'Alergi',                icon: '⚠️', detail: 'alergi', phrase: 'punya alergi' },
  { id: 'menginap',    label: 'Menginap',              icon: '🏨', detail: 'menginap', phrase: 'akan menginap' },
  { id: 'pendamping',  label: 'Membutuhkan Pendamping',icon: '🤝', detail: 'pendamping', phrase: 'butuh pendamping' },
  { id: 'parkir',      label: 'Parkir Khusus',         icon: '🅿️', phrase: 'butuh parkir khusus' },
]

export const GUEST_SEED = [
  ['papa dimsur',4,'cpp'],['lek yum',2,'cpp'],['nia',2,'cpp'],['dila',2,'cpp'],['mbak tatik',3,'cpp'],
  ['mbak ina',4,'cpp'],['mbak santi',4,'cpp'],['mbak tia',3,'cpp'],['pakde',1,'cpp'],['mas riski',2,'cpp'],
  ['bu umi + palek mono',4,'cpp'],['tante sulis',2,'cpp'],['mas fajar',2,'cpp'],['mbak lipa',4,'cpp'],
  ['tante erwin',2,'cpp'],['paklek polisi',2,'cpp'],['papa kiki',2,'cpw'],['nenek umi',2,'cpw'],
  ['nenek yeyek',3,'cpw'],['kai jen & nenek nining',2,'cpw'],['om dani & istri',3,'cpw'],['kai han',1,'cpw'],
  ['tante ririn & om ferdi',5,'cpw'],['mas sandy & istri',2,'cpw'],['om muji & tante santi',3,'cpw'],
  ['bu mimik & suami',3,'cpw'],['njo',2,'cpw'],['kak hendra',2,'cpw'],['masde',1,'cpw'],
  ['kak rani & suami',3,'cpw'],['tante eni',5,'cpw'],['tante lina',4,'cpw'],['bupuh ita',1,'cpw'],
  ['bupuh mojokerto',2,'cpw'],['fani',2,'cpw'],['plemahan',2,'cpw'],['plemahan',2,'cpw'],['plemahan',2,'cpw'],
  ['eyang kak rani',1,'cpw'],['reza',1,'teman_pria'],['bima',1,'teman_pria'],['aji',2,'teman_pria'],
  ['era',2,'teman_pria'],['luki',2,'teman_pria'],['titan',1,'teman_pria'],['destian',2,'teman_pria'],
  ['pak reza',2,'teman_pria'],['tirta',2,'teman_pria'],['bill',2,'teman_pria'],['harun',2,'teman_pria'],
  ['mas gilang',2,'teman_pria'],['ravin',2,'teman_pria'],['rendy',2,'teman_pria'],['riko',2,'teman_pria'],
  ['duta',2,'teman_pria'],['fahmi',2,'teman_pria'],['romi',2,'teman_pria'],['fahrul',2,'teman_pria'],
  ['pak nanang',2,'teman_pria'],['fikri',2,'teman_pria'],['ari',2,'teman_pria'],['mariam',2,'teman_pria'],
  ['bu novi',2,'teman_pria'],['pak yo',2,'teman_pria'],['pak david',2,'teman_pria'],['mas apri',2,'teman_pria'],
  ['mas alam',2,'teman_pria'],['bagas',2,'teman_pria'],['aldi',2,'teman_pria'],['rizal',2,'teman_pria'],
  ['zul',2,'teman_pria'],['pak andri & bu nia',2,'teman_wanita'],['mas wisnu',2,'teman_wanita'],
  ['mas yayan',2,'teman_wanita'],['om roni',2,'teman_wanita'],['mas fudin fanee',2,'teman_wanita'],
  ['mas dana',2,'teman_wanita'],['mas rudi',2,'teman_wanita'],['mas anam',2,'teman_wanita'],['retno',2,'teman_wanita'],
  ['mas irfan',2,'teman_wanita'],['mbak tari',2,'teman_wanita'],['eca',2,'teman_wanita'],['mbak iis',2,'teman_wanita'],
  ['fina',2,'teman_wanita'],['mas yuda',2,'teman_wanita'],['mas ninu',2,'teman_wanita'],['mbak hanim',2,'teman_wanita'],
  ['mbak orin',2,'teman_wanita'],['ulfa',2,'teman_wanita'],['rista',2,'teman_wanita'],['bilqis',2,'teman_wanita'],
  ['zahra',2,'teman_wanita'],['mbak desi',2,'teman_wanita'],['mbak ipeh',2,'teman_wanita'],['pipi',2,'teman_wanita'],
  ['syara',2,'teman_wanita'],['mega',2,'teman_wanita'],['bong',2,'teman_wanita'],['nopal',2,'teman_wanita'],
  ['dimas',2,'teman_wanita'],['kak diana',2,'teman_wanita'],['bu aini',2,'teman_wanita'],['mbak kiky',2,'teman_wanita'],
  ['ukik',2,'teman_wanita'],['mas riky',2,'teman_wanita'],['mbak tasya',2,'teman_wanita'],['celin',2,'teman_wanita'],
  ['tante endang',2,'tetangga_wanita'],['tante rini',2,'tetangga_wanita'],['tante alfa & suami',2,'tetangga_wanita'],
  ['bu rt & suami',2,'tetangga_wanita'],['om akibi',2,'tetangga_wanita'],['tante lita',2,'tetangga_wanita'],
  ['om rusdi',2,'tetangga_wanita'],['tante ena',2,'tetangga_wanita'],['mas jan',2,'tetangga_wanita'],
  ['tante sri',2,'tetangga_wanita'],['mas budi',2,'tetangga_wanita'],['tante ning cak kan',2,'tetangga_wanita'],
  ['mas wawan',2,'tetangga_wanita'],['eko',2,'tetangga_wanita'],['pak RT',2,'tetangga_pria'],
  ['bu vera',2,'lainnya'],['pak amri',2,'lainnya'],['pak wawan',2,'lainnya'],['pak anang',2,'lainnya'],
].map((r, i) => ({ id: i + 1, nama: r[0], jumlah: r[1], status: r[2], undangan: r[3] || 'keduanya', konfirmasi: true }))

export const BUDGET_SEED = [
  'Mahar','Seserahan','Resto','Dekor','Konsumsi','MASJID',
  'Dokumentasi','Music + Sound','MC Akad + Resepsi','Undangan Online','Undangan Cetak',
  'MakeUp Pengantin','Attire','Hair/Hijabdo','Henna/Nails Art','Kue untuk Undangan',
  'Penginapan','Souvenir','Buku Tamu','Penjaga Stand','Penerima Tamu','Kendaraan',
  'Bingkisan','Makeup Keluarga','Busana Keluarga','Biaya Penghulu',
].map((item, i) => ({ id: i + 1, item, estimasi: 0, aktual: 0, uangMuka: 0, dibayar: 0, jatuhTempo: '', remarks: '', template: true }))

// Status hubungan vendor (bukan status pembayaran — itu di Budget).
// "dipakai" = masuk anggaran otomatis (perilaku lama jadi=true). Key
// 'batal' dipertahankan (bukan diganti 'tidak_dipakai') biar nggak perlu
// migrasi data lama yang udah kepasang, cuma labelnya yang diubah.
// 'dipertimbangkan' = kandidat yang lagi dipikirin, belum diputuskan.
// 'included' BUKAN pilihan manual — status turunan (bukan disimpan di
// row), muncul kalau vendor ini ditandai sebagai "sudah termasuk" di
// Included Vendor milik vendor lain yang jadi=true. Makanya nggak masuk
// VENDOR_STATUS_ORDER (yang isinya pilihan buat <select> form).
export const VENDOR_STATUS = {
  dipakai:         { label: 'Dipakai',         icon: '✓', color: '#3B6D11', bg: '#EAF3DE',        text: '#2b5010' },
  dipertimbangkan: { label: 'Dipertimbangkan', icon: '⭐', color: '#7a5c28', bg: 'var(--gold-soft)', text: '#7a5c28' },
  included:        { label: 'Included',        icon: '🔗', color: '#0A1D4B', bg: 'var(--teal-soft)', text: '#0A1D4B' },
  batal:           { label: 'Belum Dipilih',   icon: '○', color: '#9C7575', bg: '#EDE5E2',        text: '#6b4848' },
}
export const VENDOR_STATUS_ORDER = ['dipakai', 'dipertimbangkan', 'batal']

// Jenis paket, sistem harga, buffet, include, & kebijakan — cuma relevan
// buat kategori Catering.
export const JENIS_PAKET_CATERING_OPTIONS = ['Prasmanan / Buffet', 'Box', 'Nasi Kotak', 'Bento', 'Table Set', 'Food Stall', 'Coffee Break', 'Snack Box', 'Dessert Corner', 'Live Cooking', 'Custom']
export const BUFFET_APPETIZER_SUGGEST = ['Salad', 'Soup', 'Lumpia']
export const BUFFET_MAIN_COURSE_SUGGEST = ['Nasi Putih', 'Nasi Goreng', 'Ayam Bakar', 'Ayam Goreng', 'Daging Rendang', 'Ikan', 'Sapi Lada Hitam', 'Seafood', 'Sayur', 'Sambal']
export const BUFFET_DESSERT_SUGGEST = ['Puding', 'Buah', 'Cake', 'Es Krim']
export const BUFFET_BEVERAGE_SUGGEST = ['Es Teh', 'Air Mineral', 'Jus', 'Soft Drink']
export const LIVE_COOKING_SUGGEST = ['Kebab', 'Sate', 'Steak', 'Pasta', 'Teppanyaki']
export const INCLUDE_CATERING_OPTIONS = ['Waiter', 'Chef', 'Peralatan Makan', 'Meja Buffet', 'Dekorasi Buffet', 'Chafing Dish', 'Minuman', 'Ice Cube', 'Coffee Tea', 'Welcome Drink', 'Air Mineral', 'Tissue', 'Cleaning Service', 'Peralatan Stall']
export const DURASI_PELAYANAN_CATERING_OPTIONS = ['4 Jam', '6 Jam', '8 Jam']
export const SISTEM_REFILL_OPTIONS = ['Ya', 'Tidak', 'Selama Persediaan Masih Ada']
export const KEBIJAKAN_CATERING_OPTIONS = ['Halal', 'Bisa Request Menu', 'Bisa Request Tema Buffet', 'Bisa Request Stall', 'Bisa Request Menu Anak', 'Bisa Request Vegetarian', 'Bisa Request Vegan', 'Bisa Request Gluten Free', 'Bisa Tambah Pax', 'Bisa Tambah Box', 'Bisa Tambah Stall']

// Genre musik — cuma relevan buat kategori musik/band, multi-pilih.
export const GENRE_MUSIK = ['Pop', 'Jazz', 'Akustik', 'Rock', 'Dangdut', 'Lainnya']

// Durasi liputan hari-H, acara yang diliput, & hasil yang didapat — cuma
// relevan buat kategori Fotografer & Wedding Content Creator.
export const DURASI_LIPUTAN_OPTIONS = ['4 Jam', '6 Jam', '8 Jam', 'Full Day']
export const LIPUTAN_ACARA_OPTIONS = ['Getting Ready', 'Engagement', 'Siraman', 'Sangjit', 'Akad', 'Resepsi', 'After Party']
export const HASIL_FOTOVIDEO_OPTIONS = ['Semua File', 'Foto Edit', 'Album Cetak', 'Video Highlight', 'Full Video', 'Same Day Edit', 'Instagram Reels', 'TikTok Video']

// Checklist busana & layanan makeup tambahan — cuma relevan buat kategori
// Makeup Artist (MUA), masing-masing item punya jumlah (repeatable list).
export const BUSANA_OPTIONS = ['Busana Pengantin Wanita', 'Busana Pengantin Pria', 'Busana Ibu Pengantin', 'Busana Ayah Pengantin', 'Busana Bridesmaid', 'Busana Groomsmen', 'Busana Flower Girl', 'Busana MC', 'Lainnya']
export const LAYANAN_TAMBAHAN_OPTIONS = ['Makeup Ibu Pengantin', 'Makeup Ayah Pengantin', 'Makeup Bridesmaid', 'Hijab Bridesmaid', 'Makeup Flower Girl', 'Makeup MC', 'Makeup Keluarga', 'Lainnya']

// Acara yang dibawakan, durasi, bahasa, adat, & gaya membawakan — cuma
// relevan buat kategori MC.
export const ACARA_MC_OPTIONS = ['Engagement', 'Siraman', 'Sangjit', 'Akad', 'Resepsi', 'After Party', 'Lainnya']
export const DURASI_MC_OPTIONS = ['2 Jam', '4 Jam', '6 Jam', 'Full Day']
export const BAHASA_MC_OPTIONS = ['Indonesia', 'Inggris', 'Mandarin', 'Jawa', 'Sunda', 'Lainnya']
export const ADAT_MC_OPTIONS = ['Jawa', 'Sunda', 'Batak', 'Minang', 'Tionghoa', 'Bali', 'Lainnya']
export const GAYA_MC_OPTIONS = ['Formal', 'Semi Formal', 'Santai', 'Humoris']

// Jenis souvenir, packaging, customisasi, & estimasi produksi — cuma
// relevan buat kategori Souvenir.
export const NAMA_SOUVENIR_OPTIONS = ['Mug', 'Gelas', 'Tumbler', 'Tote Bag', 'Sendok Garpu', 'Pouch', 'Lilin Aromaterapi', 'Kipas', 'Lainnya']
export const PACKAGING_OPTIONS = ['Box', 'Paper Bag', 'Organza', 'Pouch', 'Plastik', 'Custom Box', 'Lainnya']
export const CUSTOMISASI_OPTIONS = ['Custom Nama Pengantin', 'Custom Inisial', 'Custom Logo', 'Custom Tanggal Pernikahan', 'Custom Ucapan', 'Lainnya']
export const ESTIMASI_PRODUKSI_OPTIONS = ['7 Hari', '14 Hari', '21 Hari', '30 Hari']

// Jenis layanan, jumlah meeting/crew, koordinasi vendor, & dokumen — cuma
// relevan buat kategori Wedding Organizer (WO).
export const JENIS_LAYANAN_WO_OPTIONS = ['Full Wedding Organizer', 'On The Day Wedding Organizer', 'Wedding Planner', 'Wedding Consultant', 'Custom']
export const JUMLAH_MEETING_OPTIONS = ['1 Kali', '2 Kali', '3 Kali', 'Unlimited']
export const JUMLAH_CREW_OPTIONS = ['2 Orang', '4 Orang', '6 Orang', '8 Orang']
export const KOORDINASI_VENDOR_OPTIONS = ['Menghubungi seluruh vendor', 'Membuat grup koordinasi vendor', 'Memastikan kesiapan vendor', 'Mengatur timeline vendor', 'Mengatur loading vendor']
export const DOKUMEN_WO_OPTIONS = ['Rundown Acara', 'Timeline Acara', 'Family Line Up', 'Vendor Contact List', 'Layout Venue', 'Checklist Persiapan', 'Emergency Contact List']

// Jenis/konsep venue, fasilitas (sebagian punya jumlah), & kebijakan —
// cuma relevan buat kategori Venue.
export const JENIS_VENUE_OPTIONS = ['Ballroom', 'Hotel', 'Gedung', 'Convention Hall', 'Garden', 'Outdoor', 'Restaurant', 'Villa', 'Rumah', 'Lainnya']
export const KONSEP_VENUE_OPTIONS = ['Indoor', 'Outdoor', 'Semi Outdoor']
export const FASILITAS_VENUE_OPTIONS = [
  { nama: 'Ruang Makeup Pengantin', qtyLabel: 'Jumlah Ruangan' },
  { nama: 'Ruang Tunggu Keluarga', qtyLabel: 'Jumlah' },
  { nama: 'Ruang VIP', qtyLabel: 'Jumlah' },
  { nama: 'Mushola' },
  { nama: 'Toilet', qtyLabel: 'Jumlah' },
  { nama: 'Area Parkir Mobil', qtyLabel: 'Kapasitas Mobil' },
  { nama: 'Area Parkir Motor', qtyLabel: 'Kapasitas Motor' },
  { nama: 'AC' },
  { nama: 'Genset' },
  { nama: 'Lift' },
  { nama: 'Loading Dock' },
  { nama: 'Panggung' },
  { nama: 'Pelaminan Area' },
  { nama: 'Meja & Kursi' },
  { nama: 'Sound System' },
  { nama: 'LCD / LED Screen' },
  { nama: 'WiFi' },
  { nama: 'Security' },
  { nama: 'Cleaning Service' },
  { nama: 'Valet Parking' },
  { nama: 'Bridal Room' },
  { nama: 'Gudang Vendor' },
  { nama: 'Area Catering' },
  { nama: 'Area Foto' },
  { nama: 'Smoking Area' },
  { nama: 'Nursery / Ruang Menyusui' },
]
export const KEBIJAKAN_VENUE_OPTIONS = ['Bebas memilih Catering', 'Bebas memilih Dekorasi', 'Bebas memilih WO', 'Bebas memilih MUA', 'Bebas memilih MC', 'Bebas memilih Vendor Lain']

export const VENDOR_CATEGORIES = [
  { id: 'wo',        label: 'Wedding Organizer' },
  { id: 'venue',     label: 'Venue' },
  { id: 'catering',  label: 'Catering' },
  { id: 'dekorasi',  label: 'Dekorasi' },
  { id: 'musik',     label: 'Musik/Band' },
  { id: 'fotografer',label: 'Fotografer & Wedding Content Creator' },
  { id: 'mua',       label: 'Makeup Artist' },
  { id: 'mc',        label: 'MC' },
  { id: 'souvenir',  label: 'Souvenir' },
]

// Kategori yang bisa dipilih di section "Included Vendor" pada form vendor
// (vendor lain yang udah termasuk dalam paket vendor ini). Sengaja dibuat
// terpisah dari VENDOR_CATEGORIES: mencakup juga hal di luar Modul Vendor
// (Undangan/Mahar/Seserahan) yang punya tab/tabel sendiri-sendiri — di
// sini cuma dicatat sebagai label bebas ('lainnya'), TIDAK terhubung ke
// data tab tsb, biar nggak nyenggol modul lain di luar scope task ini.
export const INCLUDED_VENDOR_CATEGORY_OPTIONS = [
  ...VENDOR_CATEGORIES,
  { id: 'lainnya', label: 'Lainnya' },
]

// Status Mahar & Seserahan (tab gabungan) — set gabungan dari kedua jenis,
// form cuma nawarin subset yang relevan lewat GIFT_STATUS_BY_TYPE (Mahar
// skip "Sudah Dikemas", cuma dipakai Seserahan yang butuh tahap kemas
// sebelum diserahkan).
export const GIFT_STATUS_OPTIONS = {
  belum_dibeli:     { label: 'Belum Dibeli' },
  sudah_dibeli:     { label: 'Sudah Dibeli' },
  sudah_dikemas:    { label: 'Sudah Dikemas' },
  sudah_diserahkan: { label: 'Sudah Diserahkan' },
}
export const GIFT_STATUS_BY_TYPE = {
  mahar:     ['belum_dibeli', 'sudah_dibeli', 'sudah_diserahkan'],
  seserahan: ['belum_dibeli', 'sudah_dibeli', 'sudah_dikemas', 'sudah_diserahkan'],
}

function buildAdminSyarat(ktpLabel) {
  return [
    'Surat pengantar dari Desa/Kelurahan',
    'N1 - Surat Keterangan Untuk Nikah (dari Kelurahan)',
    'N2 - Surat Keterangan Asal Usul (dari Kelurahan)',
    'N3 - Surat Persetujuan Mempelai',
    'N4 - Surat Keterangan Tentang Orang Tua',
    'N5 - Surat Izin Orang Tua (jika umur di bawah 21 tahun)',
    'Fotocopy KTP ' + ktpLabel,
    'Fotocopy KTP Orang Tua',
    'Fotocopy KTP Saksi 1',
    'Fotocopy KTP Saksi 2',
    'Fotocopy Kartu Keluarga',
    'Fotocopy Akta Lahir',
    'Surat keterangan sehat calon suami / imunisasi calon istri',
    'Surat pernyataan belum pernah kawin disertai 2 saksi bermaterai 6000',
    'Pas photo 2x3 (5 lembar) & 4x6 (4 lembar)',
  ].map((s, i) => ({ id: i + 1, syarat: s, status: false }))
}

export const ADMIN_SEED = [
  { id: 1, grup: 'Calon Pengantin Pria',   items: buildAdminSyarat('Calon Pengantin Pria') },
  { id: 2, grup: 'Calon Pengantin Wanita', items: buildAdminSyarat('Calon Pengantin Wanita') },
]

function ckItems(rows) {
  return rows.map((r, i) => ({ id: i + 1, tugas: r[0], status: !!r[1] }))
}

// Kategori bawaan Checklist — dipakai buat render CHECKLIST_SEED, opsi
// cepat pas "Tambah Kategori", dan lookup icon kategori (termasuk fase
// lama/kategori custom yang namanya cocok salah satu dari daftar ini).
export const CHECKLIST_KATEGORI_DEFAULTS = [
  { icon: '📋', label: 'Persiapan Vendor' },
  { icon: '📄', label: 'Dokumen Pernikahan' },
  { icon: '👨‍👩‍👧‍👦', label: 'Persiapan Keluarga' },
  { icon: '🎉', label: 'Persiapan Acara' },
  { icon: '👤', label: 'Persiapan Pribadi' },
  { icon: '💍', label: 'Mahar & Seserahan' },
  { icon: '💰', label: 'Keuangan Pernikahan' },
  { icon: '📝', label: 'Lainnya' },
]
export const CHECKLIST_KATEGORI_FALLBACK_ICON = '📌'

export const CHECKLIST_SEED = [
  { id: 1, kategori: 'Persiapan Vendor', items: ckItems([
    ['Booking Venue', false],
    ['Booking Catering', false],
    ['Booking Dekorasi', false],
    ['Booking MUA', false],
    ['Booking Fotografer', false],
    ['Booking MC', false],
    ['Food Testing', false],
    ['Meeting Final Vendor', false],
  ]) },
  { id: 2, kategori: 'Dokumen Pernikahan', items: ckItems([
    ['Lengkapi Dokumen Nikah', false],
    ['Daftar KUA', false],
    ['Ambil Buku Nikah', false],
    ['Cetak Undangan', false],
  ]) },
  { id: 3, kategori: 'Persiapan Keluarga', items: ckItems([
    ['Kunjungan Keluarga', false],
    ['Brief Orang Tua', false],
    ['Brief Bridesmaid', false],
    ['Brief Groomsmen', false],
  ]) },
  { id: 4, kategori: 'Persiapan Acara', items: ckItems([
    ['Susun Rundown', false],
    ['Gladi Bersih', false],
    ['Test Sound', false],
    ['Cek Dekorasi', false],
    ['Final Seating Plan', false],
  ]) },
  { id: 5, kategori: 'Persiapan Pribadi', items: ckItems([
    ['Fitting Baju', false],
    ['Spa / Perawatan', false],
    ['Potong Rambut', false],
    ['Packing Barang', false],
    ['Latihan Jalan Masuk', false],
  ]) },
  { id: 6, kategori: 'Mahar & Seserahan', items: ckItems([
    ['Beli Mahar', false],
    ['Lengkapi Seserahan', false],
    ['Bungkus Seserahan', false],
    ['Serahkan Mahar', false],
  ]) },
  { id: 7, kategori: 'Keuangan Pernikahan', items: ckItems([
    ['Siapkan Dana Vendor', false],
    ['Siapkan Dana Darurat', false],
    ['Cek Seluruh Pembayaran', false],
  ]) },
]

// TIMELINE_SEED/TL_STATUS/TL_PIC dihapus: tab Timeline sekarang read-only
// & nggak punya data sendiri, jadi nggak ada lagi tugas bawaan yang
// di-seed ke `timeline_tasks`. Baris lama milik user yang sudah terlanjur
// ada tetap dibaca & ditampilkan (lihat useTimelineFeed.js), tugas baru
// dibuat di Checklist.

export const WP_TABS = [
  { tab: 'home',      label: 'Home' },
  { tab: 'tamu',      label: 'Tamu' },
  { tab: 'vendor',    label: 'Vendor' },
  { tab: 'gifts',     label: 'Mahar & Seserahan' },
  { tab: 'admin',     label: 'Dokumen Nikah' },
  { tab: 'checklist', label: 'Checklist' },
  { tab: 'budget',    label: 'Budget' },
  { tab: 'keuangan',  label: 'Tabungan' },
  { tab: 'timeline',  label: 'Timeline' },
  { tab: 'rundown',   label: 'Rundown' },
]

export const RUNDOWN_SESSIONS = ['Lamaran', 'Akad Nikah', 'Resepsi', 'Lainnya']

export const RUNDOWN_TEMPLATE = [
  { sesi: 'Akad Nikah', jamMulai: '06:00', jamSelesai: '07:30', kegiatan: 'Persiapan & Makeup Pengantin & Keluarga', pic: 'Makeup Artist', lokasi: 'Ruang Rias', catatan: '' },
  { sesi: 'Akad Nikah', jamMulai: '07:30', jamSelesai: '08:00', kegiatan: 'Kedatangan Keluarga & Tamu VIP', pic: 'Wedding Organizer', lokasi: 'Area Utama', catatan: '' },
  { sesi: 'Akad Nikah', jamMulai: '08:00', jamSelesai: '08:30', kegiatan: 'Penyambutan Pengantin Pria & Serah Terima', pic: 'MC', lokasi: 'Pintu Masuk', catatan: '' },
  { sesi: 'Akad Nikah', jamMulai: '08:30', jamSelesai: '09:30', kegiatan: 'Prosesi Akad Nikah & Ijab Kabul', pic: 'MC', lokasi: 'Meja Akad', catatan: 'Siapkan mahar, cincin, dan dokumen KUA' },
  { sesi: 'Akad Nikah', jamMulai: '09:30', jamSelesai: '10:15', kegiatan: 'Sungkeman & Foto Keluarga Inti', pic: 'Fotografer & Wedding Content Creator', lokasi: 'Pelaminan', catatan: '' },
  { sesi: 'Resepsi', jamMulai: '11:00', jamSelesai: '11:15', kegiatan: 'Kirab Pengantin Masuk Area Resepsi', pic: 'Wedding Organizer', lokasi: 'Hall Utama', catatan: '' },
  { sesi: 'Resepsi', jamMulai: '11:15', jamSelesai: '12:30', kegiatan: 'Salam Salaman, Ramah Tamah & Makan Siang', pic: 'Catering', lokasi: 'Pelaminan & Buffet', catatan: '' },
  { sesi: 'Resepsi', jamMulai: '12:30', jamSelesai: '13:30', kegiatan: 'Sesi Foto Bersama Teman & Rekan Kerja', pic: 'Fotografer & Wedding Content Creator', lokasi: 'Pelaminan', catatan: '' },
  { sesi: 'Resepsi', jamMulai: '13:30', jamSelesai: '14:00', kegiatan: 'Penutupan Acara & Pengemasan Barang', pic: 'Wedding Organizer', lokasi: 'All Area', catatan: 'Amankan kotak angpao, mahar, dan seserahan' },
]

// ── Timeline (halaman read-only) ────────────────────────────────────
// Kategori sumber data yang muncul di Timeline. Timeline TIDAK punya data
// sendiri — tiap kategori di sini cuma "label + warna" buat data yang
// rumahnya di modul lain (lihat useTimelineFeed.js). Nambah sumber baru
// = tambah entri di sini + satu blok di composable-nya, bukan bikin
// tabel/tab baru.
export const TIMELINE_CATEGORIES = {
  checklist: { icon: '📝', label: 'Checklist',         color: '#CD9F65', tab: 'checklist' },
  bayar:     { icon: '💰', label: 'Pembayaran',        color: '#B32E33', tab: 'budget' },
  vendor:    { icon: '🤝', label: 'Vendor',            color: '#0A1D4B', tab: 'vendor' },
  gift:      { icon: '💍', label: 'Mahar & Seserahan', color: '#810100', tab: 'gifts' },
  keuangan:  { icon: '🏦', label: 'Keuangan',          color: '#3B6D11', tab: 'keuangan' },
  acara:     { icon: '❤️', label: 'Hari Pernikahan',   color: '#6E151A', tab: 'home' },
}
export const TIMELINE_CATEGORY_ORDER = ['checklist', 'bayar', 'vendor', 'gift', 'keuangan', 'acara']

// Acara utama pernikahan. Tanggalnya disimpan di `couple` (settings), satu
// rumah dengan tanggal Hari-H yang sudah ada — diedit di tab Home, cuma
// dibaca oleh Timeline.
export const MAIN_EVENTS = [
  { key: 'tanggalLamaran', label: 'Lamaran',     icon: '💐' },
  { key: 'tanggalAkad',    label: 'Akad Nikah',  icon: '🕌' },
  { key: 'tanggalResepsi', label: 'Resepsi',     icon: '🎊' },
]

// Jenis jadwal vendor (meeting, food testing, dst). Dipakai section
// "Jadwal Vendor" di form vendor — tanggalnya otomatis nongol di Timeline.
export const VENDOR_JADWAL_JENIS = [
  'Meeting Vendor', 'Food Testing', 'Survey Lokasi', 'Fitting Baju',
  'Trial Makeup', 'Gladi Bersih', 'Loading Barang', 'Pelunasan', 'Lainnya',
]

// Kategori transaksi Wedding Fund (tab Keuangan) — daftar opsi <select>,
// beda set tergantung Jenis (Masuk/Keluar). Dana Keluar SENGAJA tidak
// punya opsi kategori vendor (Vendor/Souvenir/Undangan/dst) — pembayaran
// ke vendor cuma boleh lewat tab Budget (Single Source of Truth), biar
// nggak ada 2 jalur buat catat hal yang sama. Wedding Fund cuma nyimpen
// penarikan dana manual di luar itu; kategori 'Vendor' tetap dipakai
// sistem buat transaksi OTOMATIS dari Budget (lihat BudgetDetailModal.vue)
// tapi sengaja tidak ditawarkan sebagai pilihan manual di sini.
export const FUND_KATEGORI_MASUK  = ['Gaji', 'Bonus', 'THR', 'Orang Tua', 'Tabungan', 'Hadiah', 'Lainnya']
export const FUND_KATEGORI_KELUAR = ['Penarikan Dana', 'Biaya Administrasi', 'Lainnya']

export const STORAGE_KEYS = {
  GKEY:  'weddingGuests_v3',
  BKEY:  'weddingBudget_v1',
  VKEY:  'weddingVendors_v1',
  AKEY:  'wp_admin',
  CKEY:  'wp_checklist',
  TLKEY: 'wp_timeline',
  TAB_ORDER: 'wp_tabOrder',
}
