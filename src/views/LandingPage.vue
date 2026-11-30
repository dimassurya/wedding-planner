<template>
  <div class="lp-root">
<header class="lp-header sticky top-0 z-50 border-b transition-all duration-300" :class="scrolled ? 'border-gold-warm/20 bg-cream/95 shadow-sm backdrop-blur-md' : 'border-transparent bg-transparent'"><nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-5 sm:py-3"><a href="#top" class="flex items-center gap-2.5" aria-label="Soulmate Planner — beranda"><BrandLogo :size="36" class="shrink-0" /><span class="flex flex-col leading-none"><span class="font-script text-2xl text-burgundy-deep">Soulmate</span><span class="text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-warm">Wedding Planner</span></span></a><div class="hidden items-center gap-1 md:flex"><a href="#preview" class="rounded-xl px-3.5 py-2 font-body text-sm font-medium text-ink/70 transition hover:bg-white/60 hover:text-burgundy-deep">Preview</a><a href="#fitur" class="rounded-xl px-3.5 py-2 font-body text-sm font-medium text-ink/70 transition hover:bg-white/60 hover:text-burgundy-deep">Fitur</a><a href="#cara-kerja" class="rounded-xl px-3.5 py-2 font-body text-sm font-medium text-ink/70 transition hover:bg-white/60 hover:text-burgundy-deep">Cara Kerja</a><a href="#harga" class="rounded-xl px-3.5 py-2 font-body text-sm font-medium text-ink/70 transition hover:bg-white/60 hover:text-burgundy-deep">Harga</a><a href="#faq" class="rounded-xl px-3.5 py-2 font-body text-sm font-medium text-ink/70 transition hover:bg-white/60 hover:text-burgundy-deep">FAQ</a></div><div class="hidden items-center gap-2.5 md:flex"><a href="https://www.tiktok.com/@soulmateplanner" target="_blank" rel="noopener noreferrer" aria-label="TikTok Soulmate Planner" class="grid h-10 w-10 place-items-center rounded-xl text-burgundy-deep transition hover:bg-white/60"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.3 2.1 1.5 3.6 3.5 4v2.6c-1.3 0-2.5-.4-3.5-1v5.6a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.7a3 3 0 1 0 2.1 2.9V3h2.7z"></path></svg></a><a href="https://www.instagram.com/soulmateplanner" target="_blank" rel="noopener noreferrer" aria-label="Instagram Soulmate Planner" class="grid h-10 w-10 place-items-center rounded-xl text-burgundy-deep transition hover:bg-white/60"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"></circle></svg></a><a :href="appUrl" class="btn-primary px-5 py-2.5 text-sm">Coba Gratis<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a></div><button type="button" class="grid h-11 w-11 place-items-center rounded-xl text-burgundy-deep transition hover:bg-white/60 md:hidden" aria-label="Buka menu" :aria-expanded="mobileMenuOpen" @click="mobileMenuOpen = !mobileMenuOpen"><svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button></nav>
  <div v-if="mobileMenuOpen" class="border-t border-gold-warm/20 bg-cream/95 px-4 py-4 backdrop-blur-md md:hidden">
    <nav class="flex flex-col gap-3 text-sm font-medium text-ink/80">
      <a href="#preview" @click="mobileMenuOpen = false">Preview</a>
      <a href="#fitur" @click="mobileMenuOpen = false">Fitur</a>
      <a href="#cara-kerja" @click="mobileMenuOpen = false">Cara Kerja</a>
      <a href="#harga" @click="mobileMenuOpen = false">Harga</a>
      <a href="#faq" @click="mobileMenuOpen = false">FAQ</a>
      <a :href="appUrl" class="btn-primary mt-2 py-2.5 text-center text-sm">Coba Gratis →</a>
    </nav>
  </div>
</header>
<main id="main" v-if="!activePage">
<section id="top" class="relative overflow-hidden"><svg viewBox="0 0 120 120" class="lp-sway pointer-events-none absolute -left-6 top-10 h-40 w-40 text-gold-warm/30 sm:h-56 sm:w-56" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6C40 14 78 40 108 96"></path><path d="M18 8c10 0 19 6 22 16-11 1-20-5-22-16z"></path><path d="M40 26c11-2 21 3 24 14-12 2-22-3-24-14z"></path><path d="M64 50c11-1 21 5 23 16-12 1-22-5-23-16z"></path><path d="M86 78c10 0 19 7 21 18-11 0-20-7-21-18z"></path><circle cx="9" cy="9" r="2.2" fill="currentColor" stroke="none"></circle></svg><svg viewBox="0 0 140 140" class="lp-sway-slow pointer-events-none absolute right-2 top-24 hidden h-44 w-44 text-burgundy-mid/15 lg:block" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 132C26 96 58 92 72 54"></path><path d="M72 54C80 30 98 22 126 16"></path><path d="M36 104c-9-3-13-12-9-20 8 2 13 11 9 20z"></path><path d="M52 82c8-4 17-1 21 7-8 4-17 1-21-7z"></path><path d="M86 44c-9-2-14-10-11-19 8 2 14 10 11 19z"></path><path d="M58 64c-7 3-15 0-18-7 7-3 15 0 18 7z"></path><circle cx="74" cy="52" r="2"></circle><circle cx="40" cy="118" r="1.8"></circle><circle cx="120" cy="20" r="2.4"></circle><circle cx="126" cy="15" r="2.4"></circle><circle cx="132" cy="20" r="2.4"></circle><circle cx="123" cy="26" r="2.4"></circle><circle cx="129" cy="26" r="2.4"></circle><circle cx="126" cy="20.5" r="1.4" fill="currentColor" stroke="none"></circle></svg><div class="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-24"><div class="relative z-10 text-center lg:text-left"><span class="eyebrow animate-fade-up justify-center lg:justify-start"><svg viewBox="0 0 48 48" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="4.5"></circle><path d="M24 19.5c2-5 2-9 0-12-2 3-2 7 0 12z"></path><path d="M24 28.5c2 5 2 9 0 12-2-3-2-7 0-12z"></path><path d="M19.5 24c-5-2-9-2-12 0 3 2 7 2 12 0z"></path><path d="M28.5 24c5-2 9-2 12 0-3 2-7 2-12 0z"></path><path d="M20.8 20.8c-3.5-3.9-6.6-6.2-9.7-6.7 0.5 3.1 2.8 6.2 6.7 9.7"></path><path d="M27.2 27.2c3.5 3.9 6.6 6.2 9.7 6.7-0.5-3.1-2.8-6.2-6.7-9.7"></path></svg>Web App Perencana Pernikahan</span><h1 class="mt-4 animate-fade-up text-balance font-display text-4xl font-bold leading-[1.08] text-burgundy-deep delay-1 sm:text-5xl lg:text-6xl">Rencanakan <span class="name-script font-normal text-gold-warm">pernikahan impianmu</span> tanpa kewalahan</h1><p class="mx-auto mt-5 max-w-xl animate-fade-up text-balance font-body text-base leading-relaxed text-ink/70 delay-2 sm:text-lg lg:mx-0">Satu tempat elegan untuk mengatur budget, tabungan bersama, checklist, tamu &amp; RSVP, vendor, dokumen KUA, mahar &amp; seserahan, timeline, hingga rundown Hari H &amp; export PDF. Dibuat khusus untuk pasangan Indonesia.</p><div class="mt-7 flex animate-fade-up flex-col items-center justify-center gap-3 delay-3 sm:flex-row lg:justify-start"><a :href="appUrl" class="btn-primary w-full sm:w-auto">Coba Gratis 2 Hari<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a><a :href="waLink('Halo Admin Soulmate, saya tertarik dengan Soulmate Planner. Boleh info aktivasi & cara mulainya?')" target="_blank" rel="noopener noreferrer" class="btn-ghost w-full sm:w-auto"><svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.4 1-1l-.2-1.1-1.7-.6-.9.9c-1-.5-1.8-1.3-2.3-2.3l.9-.9-.6-1.7L9.5 8c-.6 0-1 .4-1 1z" fill="currentColor" stroke="none"></path></svg>Tanya Admin</a></div><div class="mt-6 flex animate-fade-up flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink/55 delay-4 lg:justify-start"><span class="inline-flex items-center gap-1.5"><svg viewBox="0 0 24 24" class="h-4 w-4 text-gold-warm" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg> Gratis 2 hari tanpa kartu</span><span class="inline-flex items-center gap-1.5"><svg viewBox="0 0 24 24" class="h-4 w-4 text-gold-warm" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg> 1x bayar untuk berdua</span><span class="inline-flex items-center gap-1.5"><svg viewBox="0 0 24 24" class="h-4 w-4 text-gold-warm" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"></path><path d="M9 12l2 2 4-4"></path></svg> Data aman &amp; privat</span></div></div><div class="relative z-10 flex justify-center"><div class="relative animate-fade-up delay-2"><div class="absolute -right-3 -top-3 z-20 rotate-3 animate-floaty rounded-2xl bg-white px-4 py-2.5 shadow-glow ring-1 ring-gold-warm/30 sm:-right-8"><p class="text-[10px] font-semibold uppercase tracking-widest text-gold-warm">1x Bayar untuk Berdua</p><p class="-mt-0.5"><span class="mr-1.5 font-body text-xs text-ink/40 line-through">Rp119.000</span><span class="font-display text-xl font-bold text-burgundy-deep">Rp59.000</span></p></div><LandingAppPreview v-model="heroPreview" /><div class="pointer-events-none absolute -bottom-4 left-1/2 h-10 w-56 -translate-x-1/2 rounded-[100%] bg-burgundy-deep/20 blur-2xl"></div></div></div></div><div class="lp-video-wrap mx-auto max-w-4xl px-4 pb-16 sm:px-5 lg:pb-20"><p class="mb-3 text-center text-xs text-ink/60">Lihat bagaimana Soulmate merapikan persiapan nikahmu</p><div class="lp-video-frame"><video class="lp-video-el" src="/soulmate-promo-30s.mp4" autoplay muted loop playsinline controls preload="metadata"></video></div></div></section>
<section class="border-y border-gold-warm/15 bg-white/50"><div class="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-2 sm:grid-cols-4"><div class="flex items-center gap-3 px-1 py-4"><span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-burgundy-mid ring-1 ring-gold-warm/20"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"></rect><path d="M10.5 5.5h3"></path><path d="M11 18.5h2"></path></svg></span><span class="leading-tight"><span class="block font-display text-sm font-bold text-burgundy-deep">Berbasis Web App</span><span class="block text-xs text-ink/55">Buka di browser, langsung sinkron</span></span></div><div class="flex items-center gap-3 px-1 py-4"><span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-burgundy-mid ring-1 ring-gold-warm/20"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"></path><path d="M9 12l2 2 4-4"></path></svg></span><span class="leading-tight"><span class="block font-display text-sm font-bold text-burgundy-deep">Privat &amp; Aman</span><span class="block text-xs text-ink/55">Setiap data terkunci per akun</span></span></div><div class="flex items-center gap-3 px-1 py-4"><span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-burgundy-mid ring-1 ring-gold-warm/20"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"></path><path d="M10 19a2 2 0 0 0 4 0"></path></svg></span><span class="leading-tight"><span class="block font-display text-sm font-bold text-burgundy-deep">Kolaborasi Pasangan</span><span class="block text-xs text-ink/55">Kelola bareng real-time berdua</span></span></div><div class="flex items-center gap-3 px-1 py-4"><span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-burgundy-mid ring-1 ring-gold-warm/20"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"></path><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"></path></svg></span><span class="leading-tight"><span class="block font-display text-sm font-bold text-burgundy-deep">Desain Elegan</span><span class="block text-xs text-ink/55">Nuansa burgundy &amp; emas</span></span></div></div></section>
<section id="preview" class="relative scroll-mt-20 py-20 sm:py-24"><div class="mx-auto max-w-6xl px-5"><div class="mx-auto max-w-2xl text-center"><span class="eyebrow justify-center"><svg viewBox="0 0 48 48" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="4.5"></circle><path d="M24 19.5c2-5 2-9 0-12-2 3-2 7 0 12z"></path><path d="M24 28.5c2 5 2 9 0 12-2-3-2-7 0-12z"></path><path d="M19.5 24c-5-2-9-2-12 0 3 2 7 2 12 0z"></path><path d="M28.5 24c5-2 9-2 12 0-3 2-7 2-12 0z"></path><path d="M20.8 20.8c-3.5-3.9-6.6-6.2-9.7-6.7 0.5 3.1 2.8 6.2 6.7 9.7"></path><path d="M27.2 27.2c3.5 3.9 6.6 6.2 9.7 6.7-0.5-3.1-2.8-6.2-6.7-9.7"></path></svg>Coba Preview</span><h2 class="mt-3 text-balance text-3xl font-bold sm:text-4xl">Intip Soulmate dari dalam</h2><p class="mt-4 text-balance text-base leading-relaxed text-ink/65">Klik tiap modul untuk melihat tampilannya langsung — persis seperti di aplikasinya, tanpa perlu daftar dulu.</p></div><div class="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12"><div class="order-2 lg:order-1"><div class="grid grid-cols-2 gap-2.5">
  <button
    v-for="m in previewModules"
    :key="m.id"
    type="button"
    :aria-pressed="activePreview === m.id"
    @click="activePreview = m.id"
    class="group flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition sm:px-3.5 sm:py-3"
    :class="[
      activePreview === m.id ? 'border-gold-warm/40 bg-burgundy-deep text-cream shadow-soft' : 'border-ink/8 bg-white/70 text-ink hover:border-gold-warm/30 hover:bg-white',
      m.id === 9 ? 'sm:col-span-2' : ''
    ]"
  >
    <span
      class="grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1 transition"
      :class="activePreview === m.id ? 'bg-gold-warm/20 text-gold-light ring-gold-warm/30' : 'bg-burgundy-deep/8 text-burgundy-mid ring-gold-warm/15'"
    >
      <span class="text-base leading-none">{{ m.icon }}</span>
    </span>
    <span class="min-w-0">
      <span class="block text-sm font-semibold leading-tight" :class="activePreview === m.id ? 'text-cream' : 'text-burgundy-deep'">{{ m.label }}</span>
      <span class="hidden text-[11px] leading-tight lg:block" :class="activePreview === m.id ? 'text-cream/75' : 'text-ink/50'">{{ m.desc }}</span>
    </span>
  </button>
</div><div class="mt-6 hidden items-center gap-3 lg:flex"><a :href="appUrl" class="inline-flex items-center gap-2 rounded-2xl bg-burgundy-deep px-5 py-3 font-body font-semibold text-cream shadow-soft transition hover:bg-burgundy-mid active:scale-[0.98]">Coba Gratis 2 Hari<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a><span class="text-sm text-ink/55">Gratis 2 hari penuh, tanpa kartu kredit.</span></div></div><div class="order-1 flex items-center justify-center lg:order-2"><LandingAppPreview v-model="activePreview" /></div><div class="order-3 flex flex-col items-center gap-2 lg:hidden"><a :href="appUrl" class="inline-flex items-center gap-2 rounded-2xl bg-burgundy-deep px-5 py-3 font-body font-semibold text-cream shadow-soft transition active:scale-[0.98]">Coba Gratis 2 Hari<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a><span class="text-sm text-ink/55">Gratis 2 hari penuh, tanpa kartu kredit.</span></div></div></div></section>
<section id="fitur" class="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24"><div class="mx-auto max-w-6xl px-4 sm:px-5"><div class="mx-auto max-w-2xl text-center"><span class="eyebrow justify-center"><svg viewBox="0 0 48 48" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="4.5"></circle><path d="M24 19.5c2-5 2-9 0-12-2 3-2 7 0 12z"></path><path d="M24 28.5c2 5 2 9 0 12-2-3-2-7 0-12z"></path><path d="M19.5 24c-5-2-9-2-12 0 3 2 7 2 12 0z"></path><path d="M28.5 24c5-2 9-2 12 0-3 2-7 2-12 0z"></path><path d="M20.8 20.8c-3.5-3.9-6.6-6.2-9.7-6.7 0.5 3.1 2.8 6.2 6.7 9.7"></path><path d="M27.2 27.2c3.5 3.9 6.6 6.2 9.7 6.7-0.5-3.1-2.8-6.2-6.7-9.7"></path></svg>Semua dalam Satu App</span><h2 class="mt-3 text-balance text-3xl font-bold sm:text-4xl">Setiap detail pernikahan, terurus rapi</h2><p class="mt-4 text-balance text-base leading-relaxed text-ink/65">Simulasi langsung cara kerja tiap modul Soulmate — otomatis terhubung dari Vendor, Budget, Tabungan, hingga Hari H.</p></div><div class="lp-fitur-grid mt-12">

  <!-- 1. Budget & Termin DP (Dropdown Accordion + Pelunasan) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between lp-t-xs">
            <span class="lp-hero-kicker">💰 Budget Pernikahan</span>
            <b class="text-gold-light lp-sim-num">{{ simStep === 2 ? '83%' : '61%' }}</b>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep === 2 ? '83%' : '61%' }"></div>
          </div>
          <div class="mt-2 grid gap-1 border-t border-white/15 pt-2 text-center lp-t-xxs" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
            <div><b class="block lp-t-stat text-white">Rp114,5jt</b><span class="text-white/70">Total Biaya</span></div>
            <div><b class="block lp-t-stat text-white lp-sim-num">{{ simStep === 2 ? 'Rp95,0jt' : 'Rp69,5jt' }}</b><span class="text-white/70">Sudah Dibayar</span></div>
            <div><b class="block lp-t-stat lp-sim-num" style="color: #F0E6CB;">{{ simStep === 2 ? 'Rp19,5jt' : 'Rp45,0jt' }}</b><span class="text-white/70">Sisa Tagihan</span></div>
          </div>
        </div>
        <div class="lp-app-card" :class="{ 'lp-card-active': simStep >= 1 }">
          <div class="flex items-center justify-between gap-2 lp-t-title font-semibold" style="color: #240808;">
            <span class="min-w-0 truncate">Dapur Nusantara (Catering)</span>
            <div class="flex shrink-0 items-center gap-1">
              <span class="lp-mini-pill" :class="simStep === 2 ? 'lp-st-ok' : 'lp-st-warn'">{{ simStep === 2 ? '✓ Lunas' : 'DP / Cicilan' }}</span>
              <span class="lp-chev" :class="{ open: simStep >= 1 }">⌄</span>
            </div>
          </div>
          <div class="mt-1 flex items-center justify-between gap-2 lp-t-xs" style="color: #9C7575;">
            <span class="lp-mini-tag text-white" style="background: #0A1D4B;">DARI VENDOR</span>
            <span class="font-semibold" style="color: #6E151A;">Rp45,5jt</span>
          </div>
          <div class="lp-dropdown-body" :class="{ open: simStep >= 1 }">
            <div class="mt-2 space-y-1 border-t pt-1.5 lp-t-xs" style="border-color: #EFE8DD;">
              <div class="flex items-center justify-between"><span style="color: #9C7575;">DP 1 · 01 Jun</span><span class="font-semibold" style="color: #2B5010;">Rp20,0jt ✓</span></div>
              <div class="flex items-center justify-between">
                <span style="color: #9C7575;">Pelunasan · 14 Jul</span>
                <span class="font-semibold" :style="{ color: simStep === 2 ? '#2B5010' : '#8C6214' }">{{ simStep === 2 ? 'Rp25,5jt ✓ Lunas' : 'Rp25,5jt ⏳' }}</span>
              </div>
            </div>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full" style="background: #EDEBDD;">
            <div class="lp-mini-bar-fill h-full rounded-full" :style="{ width: simStep === 2 ? '100%' : '44%', background: simStep === 2 ? '#2B5010' : '#CD9F65' }"></div>
          </div>
        </div>
        <div class="lp-app-card">
          <div class="flex items-center justify-between gap-2 lp-t-title font-semibold" style="color: #240808;">
            <span class="min-w-0 truncate">Cerita Senja Photo</span>
            <span class="lp-mini-pill lp-st-ok">✓ Lunas</span>
          </div>
          <div class="mt-1 flex items-center justify-between lp-t-xs" style="color: #9C7575;">
            <span class="lp-mini-tag text-white" style="background: #0A1D4B;">DARI VENDOR</span>
            <span class="font-semibold" style="color: #6E151A;">Rp9,5jt</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">💰</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Budget &amp; Termin DP</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Pantau total biaya, sudah dibayar, sisa tagihan, rincian termin DP/pelunasan, &amp; jatuh tempo otomatis dari Vendor.</p>
  </article>

  <!-- 2. Tabungan Nikah & Arus Kas (Slide-in Setoran -> Auto-Potong DP) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between gap-2">
            <span class="lp-hero-kicker">🏦 Tabungan Nikah</span>
            <span class="lp-mini-hero-pill" :class="{ 'lp-pill-pop': simStep > 0 }">
              {{ simStep === 0 ? 'Target Rp150jt' : simStep === 1 ? '+Rp3,0jt Masuk ✓' : '−Rp8,5jt Bayar DP' }}
            </span>
          </div>
          <p class="mt-0.5 font-display lp-t-hero-val font-bold lp-sim-num" style="color: #F0E6CB;">
            {{ simStep === 0 ? 'Rp96.000.000' : simStep === 1 ? 'Rp99.000.000' : 'Rp90.500.000' }}
          </p>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep === 0 ? '64%' : simStep === 1 ? '66%' : '60%' }"></div>
          </div>
          <div class="mt-1 flex justify-between lp-t-xxs text-white/80">
            <span>{{ simStep === 0 ? '64%' : simStep === 1 ? '66%' : '60%' }} dari target Rp150jt</span>
            <span>{{ simStep === 0 ? 'Sisa Rp54jt' : simStep === 1 ? 'Sisa Rp51jt' : 'Sisa Rp59,5jt' }}</span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          <div class="lp-app-card" :class="{ 'lp-card-active': simStep === 1 }">
            <p class="lp-t-title font-bold" style="color: #2B5010;">{{ simStep >= 1 ? '+ Rp107,5jt' : '+ Rp104,5jt' }}</p>
            <p class="lp-t-xxs" style="color: #9C7575;">Total Dana Masuk</p>
          </div>
          <div class="lp-app-card" :class="{ 'lp-card-active': simStep === 2 }">
            <p class="lp-t-title font-bold" style="color: #9C1F24;">{{ simStep === 2 ? '− Rp17,0jt' : '− Rp8,5jt' }}</p>
            <p class="lp-t-xxs" style="color: #9C7575;">Total Dana Keluar</p>
          </div>
        </div>
        <div class="lp-app-card flex items-center justify-between gap-2" :class="{ 'lp-card-active': simStep === 1 }">
          <div class="min-w-0">
            <p class="truncate lp-t-title font-medium" style="color: #240808;">{{ simStep >= 1 ? 'Setoran baru — Dinda' : 'Setoran rutin — Raka' }}</p>
            <p class="lp-t-xxs" style="color: #9C7575;">{{ simStep >= 1 ? 'Baru saja · Tabungan Bersama' : 'Hari ini' }}</p>
          </div>
          <span class="shrink-0 lp-t-title font-bold" style="color: #2B5010;">+Rp3,0jt</span>
        </div>
        <div class="lp-app-card flex items-center justify-between gap-2" :class="{ 'lp-card-active': simStep === 2 }">
          <div class="min-w-0">
            <p class="truncate lp-t-title font-medium" style="color: #240808;">{{ simStep === 2 ? 'DP 2 Catering (Auto-Potong)' : 'DP 1 Catering Nusantara' }}</p>
            <p class="lp-t-xxs" style="color: #9C7575;">Terhubung ke Budget</p>
          </div>
          <span class="shrink-0 lp-t-title font-bold" style="color: #9C1F24;">−Rp8,5jt</span>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">🏦</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Tabungan Nikah &amp; Arus Kas</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Kumpulkan dana nikah berdua, catat setoran Pria/Wanita, dan potong saldo otomatis saat bayar DP vendor.</p>
  </article>

  <!-- 3. Checklist Persiapan (Filter Chip Switch + Auto-Check) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between gap-2 lp-t-xs">
            <span class="lp-hero-kicker">✅ Checklist Persiapan</span>
            <span class="lp-mini-hero-pill">📄 Export PDF</span>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep >= 1 ? '71%' : '68%' }"></div>
          </div>
          <div class="mt-1.5 flex justify-between lp-t-xxs text-white/85">
            <span>{{ simStep >= 1 ? '71%' : '68%' }} tugas selesai</span>
            <span>{{ simStep >= 1 ? '22 / 31 Tugas' : '21 / 31 Tugas' }}</span>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="lp-mini-chip" :class="{ active: simStep === 0 }">Semua</span>
          <span class="lp-mini-chip" :class="{ active: simStep >= 1 }">🔥 Minggu Ini</span>
          <span class="ml-auto lp-t-xxs font-semibold" style="color: #2B5010;" v-if="simStep === 2">+1 Selesai ✓</span>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card flex items-center gap-2">
            <span class="lp-chk done">✓</span>
            <span class="min-w-0 flex-1 truncate lp-t-title line-through" style="color: #9C7575;">Booking venue akad &amp; resepsi</span>
            <span class="shrink-0 lp-t-xxs" style="color: #9C7575;">Selesai</span>
          </div>
          <div class="lp-app-card flex items-center gap-2" :class="{ 'lp-card-active': simStep >= 1 }">
            <span class="lp-chk" :class="{ done: simStep >= 1 }">{{ simStep >= 1 ? '✓' : '' }}</span>
            <span class="min-w-0 flex-1 truncate lp-t-title transition-all duration-300" :class="simStep >= 1 ? 'line-through' : ''" :style="{ color: simStep >= 1 ? '#9C7575' : '#240808' }">Fitting busana pengantin</span>
            <span class="shrink-0 lp-t-xxs font-semibold" :style="{ color: simStep >= 1 ? '#2B5010' : '#6E151A' }">{{ simStep >= 1 ? 'Selesai ✓' : 'H-90' }}</span>
          </div>
          <div class="lp-app-card flex items-center gap-2">
            <span class="lp-chk"></span>
            <span class="min-w-0 flex-1 truncate lp-t-title" style="color: #240808;">Urus berkas KUA (N1–N4)</span>
            <span class="shrink-0 lp-t-xxs font-semibold" style="color: #6E151A;">H-30</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">📝</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Checklist Persiapan</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Daftar tugas per kategori dengan filter minggu ini, sinkron otomatis ke Timeline &amp; 1-klik Export PDF.</p>
  </article>

  <!-- 4. Tamu & Estimasi RSVP (RSVP Live + Kapasitas Dropdown) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between">
            <span class="lp-hero-kicker">👥 Ringkasan Tamu</span>
            <span class="lp-mini-hero-pill">{{ simStep >= 1 ? 'Kursi: 298 sisa' : 'Kapasitas 400' }}</span>
          </div>
          <div class="mt-1.5 grid gap-1 text-center" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
            <div><b class="lp-mini-num text-white">127</b><span class="lp-mini-sub text-white/70">Undangan</span></div>
            <div><b class="lp-mini-num text-white">150</b><span class="lp-mini-sub text-white/70">Diundang</span></div>
            <div><b class="lp-mini-num lp-sim-num" style="color: #F0E6CB;">{{ simStep >= 1 ? '102' : '100' }}</b><span class="lp-mini-sub text-white/70">Estimasi</span></div>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="truncate lp-t-title font-semibold" style="color: #240808;">Bpk. Hendra Wijaya (4 org)</p>
              <p class="lp-t-xxs" style="color: #9C7575;">Kel. Pria · ⭐ VIP</p>
            </div>
            <span class="lp-mini-pill lp-st-ok">Hadir</span>
          </div>
          <div class="lp-app-card flex items-center justify-between gap-2" :class="{ 'lp-card-active': simStep === 2 }">
            <div class="min-w-0">
              <p class="truncate lp-t-title font-semibold" style="color: #240808;">Bpk. Santoso (Ketua RT)</p>
              <p class="lp-t-xxs" style="color: #9C7575;">Ttg. Pria · Tidak Hadir</p>
            </div>
            <span class="lp-mini-pill" style="background: #E3E8F2; color: #0A1D4B;">🎁 Hampers</span>
          </div>
          <div class="lp-app-card" :class="{ 'lp-card-active': simStep >= 1 }">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="truncate lp-t-title font-semibold" style="color: #240808;">Arif Pratama &amp; Pasangan</p>
                <p class="lp-t-xxs" style="color: #9C7575;">Tmn. Pria · 2 Kursi</p>
              </div>
              <span class="lp-mini-pill" :class="simStep >= 1 ? 'lp-st-ok' : 'lp-st-warn'">{{ simStep >= 1 ? 'Hadir ✓' : 'Belum Konfirmasi' }}</span>
            </div>
            <div class="lp-dropdown-body" :class="{ open: simStep >= 1 }">
              <p class="mt-1.5 border-t pt-1 lp-t-xxs font-medium" style="border-color: #EFE8DD; color: #2B5010;">✓ Estimasi porsi catering &amp; kursi otomatis +2</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">👥</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Tamu &amp; Estimasi RSVP</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Kelola undangan per pihak Pria/Wanita, status Hadir/Hampers, sisa kursi venue, hingga tag VIP, Lansia &amp; Menginap.</p>
  </article>

  <!-- 5. Timeline Terpadu (Auto-Merge 3 Modul) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between">
            <span class="lp-hero-kicker">📅 Timeline Menuju Hari H</span>
            <span class="lp-mini-hero-pill">{{ simStep === 0 ? 'Budget' : simStep === 1 ? 'Checklist' : 'Vendor' }}</span>
          </div>
          <p class="mt-1 lp-t-xxs text-white/75">Otomatis gabungkan Checklist, Jatuh Tempo DP &amp; Vendor</p>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card flex items-center gap-2" :class="{ 'lp-card-active': simStep === 0 }">
            <span class="w-10 shrink-0 lp-t-xs font-bold" style="color: #6E151A;">14 Jul</span>
            <span class="min-w-0 flex-1 truncate lp-t-title font-medium" style="color: #240808;">DP Catering Nusantara</span>
            <span class="lp-mini-pill lp-st-warn">Pembayaran</span>
          </div>
          <div class="lp-app-card flex items-center gap-2" :class="{ 'lp-card-active': simStep === 1 }">
            <span class="w-10 shrink-0 lp-t-xs font-bold" style="color: #6E151A;">20 Jul</span>
            <span class="min-w-0 flex-1 truncate lp-t-title font-medium" style="color: #240808;">Urus Surat N1–N4 KUA</span>
            <span class="lp-mini-pill" style="background: rgba(110, 21, 26, 0.1); color: #6E151A;">Checklist</span>
          </div>
          <div class="lp-app-card flex items-center gap-2" :class="{ 'lp-card-active': simStep === 2 }">
            <span class="w-10 shrink-0 lp-t-xs font-bold" style="color: #6E151A;">05 Agu</span>
            <span class="min-w-0 flex-1 truncate lp-t-title font-medium" style="color: #240808;">Pelunasan Grand Ballroom</span>
            <span class="lp-mini-pill" style="background: #E3E8F2; color: #0A1D4B;">Vendor</span>
          </div>
          <div class="lp-app-card flex items-center gap-2">
            <span class="w-10 shrink-0 lp-t-xs font-bold" style="color: #6E151A;">18 Agu</span>
            <span class="min-w-0 flex-1 truncate lp-t-title font-medium" style="color: #240808;">Fitting Busana Pengantin</span>
            <span class="lp-mini-pill" style="background: rgba(110, 21, 26, 0.1); color: #6E151A;">Checklist</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">📅</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Timeline Terpadu</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Linimasa otomatis yang menggabungkan seluruh deadline Checklist, jatuh tempo DP Budget, Vendor &amp; Mahar.</p>
  </article>

  <!-- 6. Vendor & Auto-Budget (Dropdown Pilihan Status -> Auto-Sync Budget) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between lp-t-xs">
            <span class="lp-hero-kicker">💍 Persiapan Vendor</span>
            <b class="text-gold-light lp-sim-num">{{ simStep === 2 ? '83%' : '67%' }}</b>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep === 2 ? '83%' : '67%' }"></div>
          </div>
          <div class="mt-1.5 flex justify-between lp-t-xxs text-white/80">
            <span>{{ simStep === 2 ? '5 dari 6 kategori selesai' : '4 dari 6 kategori selesai' }}</span>
            <b class="lp-sim-num" style="color: #F0E6CB;">{{ simStep === 2 ? 'Rp 93,0jt' : 'Rp 85,0jt' }}</b>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card">
            <div class="flex items-center justify-between gap-2">
              <span class="min-w-0 truncate lp-t-title font-semibold" style="color: #240808;">🏛️ The Grand Ballroom</span>
              <span class="lp-mini-pill lp-st-ok">✓ Dipakai</span>
            </div>
            <p class="mt-0.5 lp-t-xxs" style="color: #9C7575;">Venue · Rp 30.000.000 · 400 pax</p>
          </div>
          <div class="lp-app-card">
            <div class="flex items-center justify-between gap-2">
              <span class="min-w-0 truncate lp-t-title font-semibold" style="color: #240808;">🌸 Bloom &amp; Co. Decor</span>
              <span class="lp-mini-pill" style="background: #E3E8F2; color: #0A1D4B;">🔗 Included</span>
            </div>
            <p class="mt-0.5 lp-t-xxs" style="color: #9C7575;">Dekorasi · Included dari Venue</p>
          </div>
          <div class="lp-app-card" :class="{ 'lp-card-active': simStep >= 1 }">
            <div class="flex items-center justify-between gap-2">
              <span class="min-w-0 truncate lp-t-title font-semibold" style="color: #240808;">💄 Ayla Makeup Artist</span>
              <span class="lp-mini-pill" :class="simStep === 2 ? 'lp-st-ok' : 'lp-st-warn'">
                {{ simStep === 2 ? '✓ Dipakai' : '⭐ Dipertimbangkan ⌄' }}
              </span>
            </div>
            <div class="mt-0.5 flex items-center justify-between gap-2 lp-t-xxs" style="color: #9C7575;">
              <span>MUA · Rp 8.000.000</span>
              <span v-if="simStep === 2" class="font-bold" style="color: #2B5010;">↗ Auto-Masuk Budget</span>
            </div>
            <div class="lp-dropdown-body" :class="{ open: simStep === 1 }">
              <div class="mt-1.5 flex flex-wrap items-center gap-1 border-t pt-1.5 lp-t-xxs" style="border-color: #EFE8DD;">
                <span class="rounded px-1.5 py-0.5 font-semibold" style="background: #EBF5E6; color: #2B5010; outline: 1.5px solid #2B5010;">✓ Dipakai</span>
                <span class="rounded px-1.5 py-0.5" style="background: #FDF3DF; color: #8C6214;">⭐ Dipertimbangkan</span>
                <span class="rounded px-1.5 py-0.5" style="background: #E3E8F2; color: #0A1D4B;">Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">🤝</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Vendor &amp; Auto-Budget</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Ubah status vendor lewat dropdown (Dipakai, Dipertimbangkan, Included) &amp; biayanya langsung masuk ke Budget.</p>
  </article>

  <!-- 7. Dokumen Nikah (KUA) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between gap-2 lp-t-xs">
            <span class="lp-hero-kicker">📄 Dokumen Nikah</span>
            <span class="lp-mini-hero-pill" :class="{ 'lp-pill-pop': simStep === 2 }">{{ simStep === 2 ? '✓ Siap Export PDF' : '📄 Export PDF' }}</span>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep >= 1 ? '83%' : '67%' }"></div>
          </div>
          <div class="mt-1.5 flex justify-between lp-t-xxs text-white/85">
            <span>{{ simStep >= 1 ? '83%' : '67%' }} syarat lengkap</span>
            <span>{{ simStep >= 1 ? '5 / 6 Berkas' : '4 / 6 Berkas' }}</span>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card flex items-center justify-between gap-2"><span class="min-w-0 truncate lp-t-title" style="color: #240808;">N1 — Surat Pengantar Nikah</span><span class="lp-mini-pill lp-st-ok">✓ Lengkap</span></div>
          <div class="lp-app-card flex items-center justify-between gap-2"><span class="min-w-0 truncate lp-t-title" style="color: #240808;">KTP &amp; Kartu Keluarga</span><span class="lp-mini-pill lp-st-ok">✓ Lengkap</span></div>
          <div class="lp-app-card flex items-center justify-between gap-2" :class="{ 'lp-card-active': simStep >= 1 }">
            <span class="min-w-0 truncate lp-t-title" style="color: #240808;">Surat Numpang Nikah</span>
            <span class="lp-mini-pill" :class="simStep >= 1 ? 'lp-st-ok' : 'lp-st-warn'">{{ simStep >= 1 ? '✓ Lengkap' : 'Belum' }}</span>
          </div>
          <div class="lp-app-card flex items-center justify-between gap-2"><span class="min-w-0 truncate lp-t-title" style="color: #240808;">Sertifikat Imunisasi TT</span><span class="lp-mini-pill lp-st-warn">Belum</span></div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">📄</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Dokumen Nikah (KUA)</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Template persyaratan umum KUA lengkap — tinggal centang, edit sesuai daerahmu, &amp; Export PDF untuk dibawa.</p>
  </article>

  <!-- 8. Mahar & Seserahan -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between gap-2 lp-t-xs">
            <span class="lp-hero-kicker">💍 Mahar &amp; Seserahan</span>
            <span class="lp-mini-hero-pill">{{ simStep === 2 ? '🔗 Masuk Budget' : '📄 Export PDF' }}</span>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep >= 1 ? '75%' : '50%' }"></div>
          </div>
          <div class="mt-1.5 flex justify-between lp-t-xxs text-white/85">
            <span>{{ simStep >= 1 ? '75%' : '50%' }} persiapan selesai</span>
            <span>Total Rp18,5jt</span>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card flex items-center justify-between gap-2">
            <div class="min-w-0"><p class="lp-mini-kicker" style="color: #9C7575;">Mahar</p><p class="truncate lp-t-title font-medium" style="color: #240808;">Alat Salat &amp; Logam Mulia 10gr</p></div>
            <span class="lp-mini-pill lp-st-ok">✓ Siap</span>
          </div>
          <div class="lp-app-card flex items-center justify-between gap-2">
            <div class="min-w-0"><p class="lp-mini-kicker" style="color: #9C7575;">Seserahan</p><p class="truncate lp-t-title font-medium" style="color: #240808;">Kain Batik &amp; Kebaya (7 Box)</p></div>
            <span class="lp-mini-pill lp-st-ok">✓ Siap</span>
          </div>
          <div class="lp-app-card flex items-center justify-between gap-2" :class="{ 'lp-card-active': simStep >= 1 }">
            <div class="min-w-0"><p class="lp-mini-kicker" style="color: #9C7575;">Seserahan</p><p class="truncate lp-t-title font-medium" style="color: #240808;">Kosmetik &amp; Parfum</p></div>
            <span class="lp-mini-pill" :class="simStep >= 1 ? 'lp-st-ok' : 'lp-st-warn'">{{ simStep >= 1 ? '✓ Siap' : 'Proses' }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">💍</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Mahar &amp; Seserahan</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Daftar mahar, seserahan, dan souvenir tersusun rapi — otomatis terhubung ke Budget &amp; bisa Export PDF.</p>
  </article>

  <!-- 9. Home & Kolaborasi Berdua (1:1 dengan Live Home di LandingAppPreview) -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="lp-hero-kicker">Hari Bahagia</p>
            <p class="lp-hm-script">Raka &amp; Dinda</p>
            <p class="lp-t-xxs text-white/85">Minggu, 21 Mar 2027</p>
            <p class="lp-t-xxs text-white/65">08.00 – 14.00 · Akad &amp; Resepsi</p>
          </div>
          <div class="lp-hm-count-box shrink-0 text-center">
            <b class="lp-mini-num" style="color: #F0E6CB;">112</b>
            <span class="lp-mini-sub text-white/80">hari lagi</span>
          </div>
        </div>
        <div class="lp-app-card flex items-center justify-between gap-2" :class="{ 'lp-card-active': simStep > 0 }">
          <div class="flex min-w-0 items-center gap-2">
            <span class="grid h-6 w-6 shrink-0 place-items-center rounded-lg lp-t-title" style="background: rgba(179, 46, 51, 0.12); color: #B32E33;">♥</span>
            <div class="min-w-0">
              <p class="truncate lp-t-title font-semibold" style="color: #240808;">Pasangan Aktif</p>
              <p class="truncate lp-t-xxs" style="color: #9C7575;">
                {{ simStep === 0 ? 'Terhubung dengan Dinda' : simStep === 1 ? 'Dinda mencentang Fitting ✓' : 'Raka update DP Catering ✓' }}
              </p>
            </div>
          </div>
          <span class="lp-mini-pill lp-st-ok inline-flex items-center gap-1"><span class="lp-pulse-dot"></span>Realtime</span>
        </div>
        <div class="lp-app-card">
          <div class="flex items-center justify-between lp-t-xs font-semibold" style="color: #240808;">
            <span>Progress Persiapan</span>
            <b style="color: #6E151A;">{{ simStep === 2 ? '71%' : '68%' }}</b>
          </div>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full" style="background: #EDEBDD;">
            <div class="lp-mini-bar-fill h-full rounded-full" style="background: #CD9F65;" :style="{ width: simStep === 2 ? '71%' : '68%' }"></div>
          </div>
          <p class="mt-1.5 lp-t-xxs" style="color: #2B5010;">✨ Aman! Tidak ada yang mendesak — persiapan masih di jalurnya.</p>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">🏠</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Home &amp; Kolaborasi Berdua</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Countdown hari-H, ringkasan hal mendesak, dan kolaborasi real-time berdua di HP masing-masing.</p>
  </article>

  <!-- 10. Rundown Hari H & Export PDF -->
  <article class="lp-fitur-card group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-glow">
    <div class="lp-app-frame mb-4 cursor-pointer" @click="nextSim">
      <div class="space-y-2">
        <div class="lp-app-hero">
          <div class="flex items-center justify-between lp-t-xs">
            <span class="lp-hero-kicker">⏱ Rundown Acara Hari H</span>
          </div>
          <div class="mt-1.5 flex flex-wrap gap-1.5">
            <span class="lp-mini-hero-pill">📄 Export PDF</span>
            <span class="lp-mini-hero-pill" :class="{ 'lp-pill-pop': simStep === 2 }">{{ simStep === 2 ? '✓ Tersalin ke WA!' : '📲 Salin WA' }}</span>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="lp-app-card flex items-center gap-2">
            <span class="w-9 shrink-0 lp-t-title font-bold" style="color: #6E151A;">07.00</span>
            <div class="min-w-0 flex-1"><p class="truncate lp-t-title font-medium" style="color: #240808;">Make Up &amp; Busana</p><p class="truncate lp-t-xxs" style="color: #9C7575;">Persiapan · MUA &amp; WO</p></div>
            <span class="lp-mini-pill lp-st-ok">✓ Selesai</span>
          </div>
          <div class="lp-app-card flex items-center gap-2">
            <span class="w-9 shrink-0 lp-t-title font-bold" style="color: #6E151A;">08.00</span>
            <div class="min-w-0 flex-1"><p class="truncate lp-t-title font-medium" style="color: #240808;">Prosesi Akad &amp; Ijab Qabul</p><p class="truncate lp-t-xxs" style="color: #9C7575;">Akad Nikah · Penghulu &amp; MC</p></div>
            <span class="lp-mini-pill lp-st-ok">✓ Selesai</span>
          </div>
          <div class="lp-app-card flex items-center gap-2" :class="{ 'lp-card-active': simStep >= 1 }">
            <span class="w-9 shrink-0 lp-t-title font-bold" style="color: #6E151A;">11.00</span>
            <div class="min-w-0 flex-1"><p class="truncate lp-t-title font-medium" style="color: #240808;">Kirab &amp; Resepsi</p><p class="truncate lp-t-xxs" style="color: #9C7575;">Resepsi · MC &amp; Catering</p></div>
            <span class="lp-mini-pill" :class="simStep >= 1 ? 'lp-st-ok' : 'lp-st-warn'">{{ simStep >= 1 ? '✓ Selesai' : 'Berlangsung' }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2.5"><span class="lp-feat-ico">⏱️</span><h3 class="font-display text-lg font-bold leading-snug text-burgundy-deep">Rundown Hari H &amp; Export PDF</h3></div>
    <p class="mt-2.5 text-sm leading-relaxed text-ink/65">Susunan acara jam-ke-jam untuk WO, MC &amp; keluarga. Sekali klik langsung jadi PDF cantik atau teks WhatsApp.</p>
  </article>

</div></div></section>
<section id="cara-kerja" class="relative scroll-mt-20 overflow-hidden py-20 sm:py-24"><div class="floral-tile pointer-events-none absolute inset-0 opacity-[0.5]"></div><svg viewBox="0 0 140 140" class="pointer-events-none absolute -right-4 bottom-4 hidden h-48 w-48 text-burgundy-mid/12 lg:block" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 132C26 96 58 92 72 54"></path><path d="M72 54C80 30 98 22 126 16"></path><path d="M36 104c-9-3-13-12-9-20 8 2 13 11 9 20z"></path><path d="M52 82c8-4 17-1 21 7-8 4-17 1-21-7z"></path><path d="M86 44c-9-2-14-10-11-19 8 2 14 10 11 19z"></path><path d="M58 64c-7 3-15 0-18-7 7-3 15 0 18 7z"></path><circle cx="74" cy="52" r="2"></circle><circle cx="40" cy="118" r="1.8"></circle><circle cx="120" cy="20" r="2.4"></circle><circle cx="126" cy="15" r="2.4"></circle><circle cx="132" cy="20" r="2.4"></circle><circle cx="123" cy="26" r="2.4"></circle><circle cx="129" cy="26" r="2.4"></circle><circle cx="126" cy="20.5" r="1.4" fill="currentColor" stroke="none"></circle></svg><div class="relative mx-auto max-w-6xl px-5"><div class="mx-auto max-w-2xl text-center"><span class="eyebrow justify-center"><svg viewBox="0 0 48 48" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="4.5"></circle><path d="M24 19.5c2-5 2-9 0-12-2 3-2 7 0 12z"></path><path d="M24 28.5c2 5 2 9 0 12-2-3-2-7 0-12z"></path><path d="M19.5 24c-5-2-9-2-12 0 3 2 7 2 12 0z"></path><path d="M28.5 24c5-2 9-2 12 0-3 2-7 2-12 0z"></path><path d="M20.8 20.8c-3.5-3.9-6.6-6.2-9.7-6.7 0.5 3.1 2.8 6.2 6.7 9.7"></path><path d="M27.2 27.2c3.5 3.9 6.6 6.2 9.7 6.7-0.5-3.1-2.8-6.2-6.7-9.7"></path></svg>Cara Kerja</span><h2 class="mt-3 text-balance text-3xl font-bold sm:text-4xl">Mulai dalam tiga langkah mudah</h2></div><ol class="mt-12 grid gap-5 md:grid-cols-3"><li class="card relative flex flex-col gap-3"><div class="flex items-center gap-3"><span class="font-display text-3xl font-bold text-gold-warm/70">01</span><span class="h-px flex-1 bg-gradient-to-r from-gold-warm/40 to-transparent"></span></div><h3 class="font-display text-xl font-bold text-burgundy-deep">Daftar &amp; buat profil</h3><p class="text-sm leading-relaxed text-ink/65">Masuk ke web app, isi nama pasangan dan tanggal pernikahan. Countdown langsung berjalan.</p><svg viewBox="0 0 24 24" class="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-gold-warm/40 md:block" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></li><li class="card relative flex flex-col gap-3"><div class="flex items-center gap-3"><span class="font-display text-3xl font-bold text-gold-warm/70">02</span><span class="h-px flex-1 bg-gradient-to-r from-gold-warm/40 to-transparent"></span></div><h3 class="font-display text-xl font-bold text-burgundy-deep">Atur persiapanmu</h3><p class="text-sm leading-relaxed text-ink/65">Isi budget, tabungan bersama, checklist, daftar tamu, vendor, dan dokumen KUA. Semua tersimpan otomatis.</p><svg viewBox="0 0 24 24" class="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-gold-warm/40 md:block" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></li><li class="card relative flex flex-col gap-3"><div class="flex items-center gap-3"><span class="font-display text-3xl font-bold text-gold-warm/70">03</span><span class="h-px flex-1 bg-gradient-to-r from-gold-warm/40 to-transparent"></span></div><h3 class="font-display text-xl font-bold text-burgundy-deep">Pantau sampai hari-H</h3><p class="text-sm leading-relaxed text-ink/65">Lihat progres lewat dashboard, terima pengingat, dan nikmati hari bahagia tanpa panik.</p></li></ol><div class="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"><a :href="appUrl" class="btn-primary w-full sm:w-auto">Mulai Sekarang — Gratis<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a><a :href="waLink('Halo Admin Soulmate, saya tertarik dengan Soulmate Planner. Boleh info aktivasi & cara mulainya?')" target="_blank" rel="noopener noreferrer" class="btn-ghost w-full sm:w-auto"><svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.4 1-1l-.2-1.1-1.7-.6-.9.9c-1-.5-1.8-1.3-2.3-2.3l.9-.9-.6-1.7L9.5 8c-.6 0-1 .4-1 1z" fill="currentColor" stroke="none"></path></svg>Tanya dulu via WhatsApp</a></div></div></section>
<section class="relative py-16 sm:py-20">
  <div class="mx-auto max-w-6xl px-5">
    <div class="mx-auto max-w-2xl text-center">
      <span class="eyebrow justify-center">Lebih Praktis dari Spreadsheet</span>
      <h2 class="mt-3 text-balance text-3xl font-bold sm:text-4xl">Kenapa tidak pakai Excel biasa saja?</h2>
      <p class="mt-3 text-balance text-base leading-relaxed text-ink/65">Spreadsheet sering berantakan saat dibuka di HP. Soulmate dirancang khusus agar kamu dan pasangan fokus pada persiapan, bukan memperbaiki rumus.</p>
    </div>
    <div class="lp-cmp-grid">
      <div class="lp-cmp-card lp-cmp-old">
        <div class="lp-cmp-head">
          <span class="lp-cmp-tag old">Cara Lama</span>
          <h3>Spreadsheet / Excel Manual</h3>
        </div>
        <ul class="lp-cmp-list">
          <li><span class="lp-ico bad">✕</span> Harus zoom-in / zoom-out saat dibuka di layar HP</li>
          <li><span class="lp-ico bad">✕</span> Rumus gampang error &amp; tidak otomatis masuk ke budget</li>
          <li><span class="lp-ico bad">✕</span> Bikin PDF rundown &amp; daftar KUA harus format ulang manual</li>
          <li><span class="lp-ico bad">✕</span> Tidak ada countdown &amp; pengingat jatuh tempo DP</li>
        </ul>
      </div>

      <div class="lp-cmp-card lp-cmp-new">
        <span class="lp-cmp-badge">✦ Lebih Hemat Waktu &amp; Pikiran</span>
        <div class="lp-cmp-head">
          <span class="lp-cmp-tag new">Direkomendasikan</span>
          <h3>Soulmate Wedding Planner</h3>
        </div>
        <ul class="lp-cmp-list">
          <li><span class="lp-ico good">✓</span> Tampilan khusus HP &amp; laptop — nyaman diisi kapan saja</li>
          <li><span class="lp-ico good">✓</span> Pilih vendor otomatis masuk Budget &amp; potong saldo Tabungan</li>
          <li><span class="lp-ico good">✓</span> 1-klik Export PDF cantik untuk Rundown, Checklist, Mahar &amp; KUA</li>
          <li><span class="lp-ico good">✓</span> Kolaborasi real-time berdua (1x bayar untuk 2 akun)</li>
        </ul>
      </div>
    </div>

    <div class="lp-testi-grid">
      <div class="lp-testi-card">
        <p class="lp-testi-who">★★★★★ · Nisa &amp; Bima</p>
        <p class="lp-testi-txt">"Dulu sempat pakai Excel tapi ribet banget pas buka di HP. Pindah ke Soulmate langsung rapi, rundown PDF-nya kepake banget buat briefing WO &amp; keluarga."</p>
      </div>
      <div class="lp-testi-card">
        <p class="lp-testi-who">★★★★★ · Rara &amp; Bagas</p>
        <p class="lp-testi-txt">"Fitur kolaborasi berdua bikin gak perlu tanya-tanya lagi DP mana yang udah dibayar. Sekali bayar 59rb berasa murah banget dibanding pusingnya."</p>
      </div>
      <div class="lp-testi-card">
        <p class="lp-testi-who">★★★★★ · Putri &amp; Dimas</p>
        <p class="lp-testi-txt">"Template dokumen KUA dan checklist-nya ngebantu banget biar gak ada berkas yang kelewat sebelum daftar nikah."</p>
      </div>
    </div>
  </div>
</section>
<section id="harga" class="relative scroll-mt-20 py-20 sm:py-24"><div class="mx-auto max-w-3xl px-5"><div class="mx-auto max-w-2xl text-center"><span class="eyebrow justify-center"><svg viewBox="0 0 48 48" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="4.5"></circle><path d="M24 19.5c2-5 2-9 0-12-2 3-2 7 0 12z"></path><path d="M24 28.5c2 5 2 9 0 12-2-3-2-7 0-12z"></path><path d="M19.5 24c-5-2-9-2-12 0 3 2 7 2 12 0z"></path><path d="M28.5 24c5-2 9-2 12 0-3 2-7 2-12 0z"></path><path d="M20.8 20.8c-3.5-3.9-6.6-6.2-9.7-6.7 0.5 3.1 2.8 6.2 6.7 9.7"></path><path d="M27.2 27.2c3.5 3.9 6.6 6.2 9.7 6.7-0.5-3.1-2.8-6.2-6.7-9.7"></path></svg>Harga</span><h2 class="mt-3 text-balance text-3xl font-bold sm:text-4xl">Satu kali bayar, akses penuh berdua</h2><p class="mt-4 text-balance text-base leading-relaxed text-ink/65">Tanpa biaya bulanan. Cukup bayar sekali untuk kamu dan pasanganmu — akses selamanya sampai hari bahagia.</p></div><div class="relative mx-auto mt-12 max-w-md"><div class="absolute -top-4 left-1/2 z-10 -translate-x-1/2"><span class="lp-price-badge inline-flex items-center gap-1.5 rounded-full bg-gold-warm font-bold uppercase tracking-wider text-burgundy-deep shadow-soft"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"></path><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"></path></svg>Hemat 50% · 1x Bayar Berdua</span></div><div class="lp-price-card relative overflow-hidden rounded-[2rem] bg-burgundy-deep px-6 pb-8 text-cream shadow-glow sm:px-7"><svg viewBox="0 0 120 120" class="pointer-events-none absolute -right-5 -top-3 h-32 w-32 text-gold-light/15" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6C40 14 78 40 108 96"></path><path d="M18 8c10 0 19 6 22 16-11 1-20-5-22-16z"></path><path d="M40 26c11-2 21 3 24 14-12 2-22-3-24-14z"></path><path d="M64 50c11-1 21 5 23 16-12 1-22-5-23-16z"></path><path d="M86 78c10 0 19 7 21 18-11 0-20-7-21-18z"></path><circle cx="9" cy="9" r="2.2" fill="currentColor" stroke="none"></circle></svg><p class="text-center text-sm font-semibold uppercase tracking-[0.2em] text-gold-light/90">Soulmate Planner</p><div class="lp-price-row mt-4"><span class="lp-price-old font-body text-cream/40 line-through">Rp119.000</span><span class="lp-price-main font-display font-bold leading-none text-cream">Rp59.000</span></div><p class="mt-2 text-center text-sm text-cream/65">sekali bayar · untuk kamu &amp; pasanganmu</p><div class="leaf-divider my-6 opacity-80"></div><ul class="space-y-3"><li class="flex items-start gap-3 text-sm leading-relaxed text-cream/90"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-warm/20 text-gold-light"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg></span>Semua 10 modul: Home, Budget, Tabungan, Checklist</li><li class="flex items-start gap-3 text-sm leading-relaxed text-cream/90"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-warm/20 text-gold-light"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg></span>Tamu &amp; RSVP, Vendor, Mahar &amp; Seserahan</li><li class="flex items-start gap-3 text-sm leading-relaxed text-cream/90"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-warm/20 text-gold-light"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg></span>Rundown Acara Hari H (Template + Salin WA)</li><li class="flex items-start gap-3 text-sm leading-relaxed text-cream/90"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-warm/20 text-gold-light"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg></span>Export PDF cantik siap cetak (Rundown, Checklist, Mahar, KUA)</li><li class="flex items-start gap-3 text-sm leading-relaxed text-cream/90"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-warm/20 text-gold-light"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg></span>Kolaborasi Pasangan real-time (1 akun pasangan gratis)</li><li class="flex items-start gap-3 text-sm leading-relaxed text-cream/90"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-warm/20 text-gold-light"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4 4 10-10"></path></svg></span>Akses dari HP &amp; laptop + Backup data JSON/CSV</li></ul><div class="mt-7 flex flex-col gap-2.5"><a :href="appUrl" class="lp-price-btn inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-warm font-body font-bold text-burgundy-deep shadow-soft transition hover:bg-gold-light active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold-light/40">Mulai Trial Gratis 2 Hari<svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a><a :href="waLink('Halo Admin Soulmate, saya tertarik dengan Soulmate Planner. Boleh info aktivasi & cara mulainya?')" target="_blank" rel="noopener noreferrer" class="lp-price-btn-wa inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cream/25 font-body font-semibold text-cream transition hover:bg-cream/10 active:scale-[0.98]"><svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.4 1-1l-.2-1.1-1.7-.6-.9.9c-1-.5-1.8-1.3-2.3-2.3l.9-.9-.6-1.7L9.5 8c-.6 0-1 .4-1 1z" fill="currentColor" stroke="none"></path></svg>Tanya Admin via WhatsApp</a></div><p class="mt-4 text-center text-xs text-cream/60">Pembayaran instan via QRIS setelah masa coba — akun langsung aktif otomatis.</p></div></div></div></section>
<section id="faq" class="scroll-mt-20 py-16 sm:py-24"><div class="mx-auto max-w-3xl px-4 sm:px-5"><div class="mx-auto max-w-2xl text-center"><span class="eyebrow justify-center"><svg viewBox="0 0 48 48" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="4.5"></circle><path d="M24 19.5c2-5 2-9 0-12-2 3-2 7 0 12z"></path><path d="M24 28.5c2 5 2 9 0 12-2-3-2-7 0-12z"></path><path d="M19.5 24c-5-2-9-2-12 0 3 2 7 2 12 0z"></path><path d="M28.5 24c5-2 9-2 12 0-3 2-7 2-12 0z"></path><path d="M20.8 20.8c-3.5-3.9-6.6-6.2-9.7-6.7 0.5 3.1 2.8 6.2 6.7 9.7"></path><path d="M27.2 27.2c3.5 3.9 6.6 6.2 9.7 6.7-0.5-3.1-2.8-6.2-6.7-9.7"></path></svg>Pertanyaan Umum</span><h2 class="lp-faq-title mt-3 text-balance font-bold">Masih ragu? Mungkin ini jawabannya</h2></div><div class="mt-8 space-y-2.5 sm:mt-10 sm:space-y-3"><div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 0" @click="openFaq = openFaq === 0 ? -1 : 0"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah Soulmate perlu diinstal? Bisa di iPhone?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 0 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45 sm:h-4 sm:w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 0 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Tidak wajib — Soulmate adalah web app yang langsung jalan di browser HP &amp; laptop. Kalau ingin ikon di layar utama HP: di Android ketuk &ldquo;Install Aplikasi&rdquo; di menu ☰, sedangkan di iPhone buka lewat Safari → ketuk tombol Bagikan (kotak panah atas) → pilih &ldquo;Tambahkan ke Layar Utama&rdquo; → Tambah.</p></div></div></div><div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 1" @click="openFaq = openFaq === 1 ? -1 : 1"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Bagaimana cara bayar &amp; aktivasinya?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 1 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45 sm:h-4 sm:w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 1 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Pembayaran menggunakan QRIS — cukup scan lewat e-wallet atau m-banking apa saja. Begitu terkonfirmasi, akun langsung aktif otomatis tanpa perlu tunggu admin.</p></div></div></div><div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 2" @click="openFaq = openFaq === 2 ? -1 : 2"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah ada masa coba gratis?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 2 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45 sm:h-4 sm:w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 2 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Ya. Kamu mendapat masa coba gratis 2 hari penuh untuk mencoba seluruh fitur Soulmate Planner sebelum memutuskan aktivasi permanen.</p></div></div></div><div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 3" @click="openFaq = openFaq === 3 ? -1 : 3"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah harga Rp59.000 berlaku selamanya?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 3 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45 sm:h-4 sm:w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 3 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Rp59.000 adalah harga promo minggu ini (dari Rp119.000) untuk akses penuh sekali bayar. Harga bisa berubah sewaktu-waktu, jadi sebaiknya manfaatkan selagi promo.</p></div></div></div><div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 4" @click="openFaq = openFaq === 4 ? -1 : 4"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah data pernikahan saya aman?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 4 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45 sm:h-4 sm:w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 4 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Aman. Setiap data terkunci per akun dengan Row Level Security sehingga hanya bisa diakses oleh kamu dan pasanganmu setelah login.</p></div></div></div><div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 5" @click="openFaq = openFaq === 5 ? -1 : 5"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah pasangan saya harus bayar lagi?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 5 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45 sm:h-4 sm:w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 5 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Tidak! Cukup 1x bayar Rp59.000 untuk berdua. Kamu bisa langsung mengundang pasanganmu lewat fitur Kolaborasi Pasangan secara gratis dan mengedit budget, tamu, rundown, serta checklist secara real-time.</p></div></div></div></div><p class="mt-7 text-center text-xs text-ink/60 sm:mt-8 sm:text-sm">Punya pertanyaan lain? <a :href="waLink('Halo Admin Soulmate, saya tertarik dengan Soulmate Planner. Boleh info aktivasi & cara mulainya?')" target="_blank" rel="noopener noreferrer" class="font-semibold text-burgundy-mid underline decoration-gold-warm/50 underline-offset-2 hover:text-burgundy-deep">Chat admin via WhatsApp</a></p></div></section>
<section class="px-5 pb-20 sm:pb-24"><div class="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-burgundy-deep px-6 py-14 text-center shadow-glow sm:px-12 sm:py-20"><div class="floral-tile pointer-events-none absolute inset-0 opacity-[0.12]"></div><svg viewBox="0 0 120 120" class="pointer-events-none absolute -left-6 -top-4 h-44 w-44 text-gold-light/15" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6C40 14 78 40 108 96"></path><path d="M18 8c10 0 19 6 22 16-11 1-20-5-22-16z"></path><path d="M40 26c11-2 21 3 24 14-12 2-22-3-24-14z"></path><path d="M64 50c11-1 21 5 23 16-12 1-22-5-23-16z"></path><path d="M86 78c10 0 19 7 21 18-11 0-20-7-21-18z"></path><circle cx="9" cy="9" r="2.2" fill="currentColor" stroke="none"></circle></svg><svg viewBox="0 0 140 140" class="pointer-events-none absolute -bottom-6 -right-4 h-48 w-48 text-gold-light/15" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 132C26 96 58 92 72 54"></path><path d="M72 54C80 30 98 22 126 16"></path><path d="M36 104c-9-3-13-12-9-20 8 2 13 11 9 20z"></path><path d="M52 82c8-4 17-1 21 7-8 4-17 1-21-7z"></path><path d="M86 44c-9-2-14-10-11-19 8 2 14 10 11 19z"></path><path d="M58 64c-7 3-15 0-18-7 7-3 15 0 18 7z"></path><circle cx="74" cy="52" r="2"></circle><circle cx="40" cy="118" r="1.8"></circle><circle cx="120" cy="20" r="2.4"></circle><circle cx="126" cy="15" r="2.4"></circle><circle cx="132" cy="20" r="2.4"></circle><circle cx="123" cy="26" r="2.4"></circle><circle cx="129" cy="26" r="2.4"></circle><circle cx="126" cy="20.5" r="1.4" fill="currentColor" stroke="none"></circle></svg><div class="relative"><p class="name-script text-3xl text-gold-light sm:text-4xl">Wujudkan hari bahagiamu</p><h2 class="mx-auto mt-3 max-w-2xl text-balance font-display text-3xl font-bold text-cream sm:text-4xl">Mulai rencanakan pernikahanmu hari ini</h2><p class="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-cream/75">Bergabung dengan pasangan yang merencanakan pernikahan lebih tenang bersama Soulmate. Coba gratis, aktivasi kapan pun kamu siap.</p><div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"><a :href="appUrl" class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-warm px-7 py-3.5 font-body font-bold text-burgundy-deep shadow-soft transition hover:bg-gold-light active:scale-[0.98] sm:w-auto">Coba Gratis Sekarang<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a><a :href="waLink('Halo Admin Soulmate, saya tertarik dengan Soulmate Planner. Boleh info aktivasi & cara mulainya?')" target="_blank" rel="noopener noreferrer" class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cream/25 px-7 py-3.5 font-body font-semibold text-cream transition hover:bg-cream/10 active:scale-[0.98] sm:w-auto"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.4 1-1l-.2-1.1-1.7-.6-.9.9c-1-.5-1.8-1.3-2.3-2.3l.9-.9-.6-1.7L9.5 8c-.6 0-1 .4-1 1z" fill="currentColor" stroke="none"></path></svg>Tanya Admin</a></div></div></div></section>
</main>
<main v-else class="lp-legal-main">
  <div class="lp-legal-nav">
    <button type="button" class="lp-legal-back" @click="openPage(null)">← Kembali ke Beranda</button>
    <div class="lp-legal-tabs">
      <button type="button" class="lp-legal-tab" :class="{ active: activePage === 'syarat-ketentuan' }" @click="openPage('syarat-ketentuan')">Syarat &amp; Ketentuan</button>
      <button type="button" class="lp-legal-tab" :class="{ active: activePage === 'kebijakan-refund' }" @click="openPage('kebijakan-refund')">Kebijakan Refund</button>
      <button type="button" class="lp-legal-tab" :class="{ active: activePage === 'faq' }" @click="openPage('faq')">FAQ</button>
      <button type="button" class="lp-legal-tab" :class="{ active: activePage === 'kontak' }" @click="openPage('kontak')">Kontak</button>
    </div>
  </div>

  <article v-if="activePage === 'syarat-ketentuan'" class="lp-legal-card card">
    <header class="lp-legal-head">
      <span class="lp-legal-eyebrow">✦ Dokumen Legal</span>
      <h1 class="lp-legal-h1">Syarat &amp; Ketentuan</h1>
      <p class="lp-legal-meta">Diperbarui: November 2026 · Berlaku untuk layanan Soulmate Wedding Planner</p>
    </header>
    <div class="lp-legal-sections">
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">01</span> Identitas Penyedia Layanan</h2>
        <p class="lp-legal-p">Layanan web aplikasi <strong>Soulmate Wedding Planner</strong> dikelola oleh <strong>Soulmate Wedding Planner</strong>, beralamat di Simo Gunung Baru Jaya Blok E 58A, Surabaya, Kecamatan Sawahan, Kelurahan Putat Jaya 60255, Indonesia (Email: <a href="mailto:Dimassurya460@gmail.com">Dimassurya460@gmail.com</a> · Telepon/WA: <a href="tel:+6281234500807">081234500807</a>).</p>
      </section>
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">02</span> Ruang Lingkup Layanan</h2>
        <p class="lp-legal-p">Soulmate Wedding Planner menyediakan aplikasi perencana pernikahan digital berbasis web (PWA) yang mencakup pengelolaan Budget &amp; Termin DP, Tabungan Nikah, Checklist Persiapan, Tamu &amp; RSVP, Vendor, Mahar &amp; Seserahan, Dokumen KUA, Timeline, Rundown Hari H &amp; Export PDF, serta Kolaborasi Pasangan secara real-time.</p>
      </section>
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">03</span> Masa Coba Gratis &amp; Pembayaran</h2>
        <ul class="lp-legal-list">
          <li>Pengguna baru memperoleh masa coba gratis selama <strong>2 hari penuh</strong> sebelum melakukan aktivasi berbayar.</li>
          <li>Biaya aktivasi penuh adalah <strong>Rp59.000</strong> (sekali bayar untuk 2 akun pasangan — pengguna &amp; pasangan) tanpa biaya langganan bulanan.</li>
          <li>Pembayaran diproses secara resmi melalui payment gateway <strong>iPaymu</strong> (QRIS). Setelah pembayaran terkonfirmasi, akses akun aktif secara otomatis.</li>
        </ul>
      </section>
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">04</span> Akun, Privasi &amp; Keamanan Data</h2>
        <ul class="lp-legal-list">
          <li>Setiap pengguna wajib menggunakan alamat email aktif yang sah saat mendaftar.</li>
          <li>Data pernikahan tersimpan aman dengan isolasi per akun (Row Level Security) sehingga hanya dapat diakses oleh pemilik akun dan pasangan yang diundang.</li>
          <li>Pengguna dilarang menyalahgunakan sistem, mencoba mengakses data pengguna lain, atau mendistribusikan ulang akses aplikasi secara komersial tanpa izin tertulis.</li>
        </ul>
      </section>
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">05</span> Perubahan Ketentuan &amp; Hubungi Kami</h2>
        <p class="lp-legal-p">Soulmate Wedding Planner berhak memperbarui syarat &amp; ketentuan ini sewaktu-waktu. Untuk pertanyaan terkait layanan, silakan hubungi kami melalui halaman <button type="button" class="lp-legal-linkbtn" @click="openPage('kontak')">Kontak</button>.</p>
      </section>
    </div>
  </article>

  <article v-else-if="activePage === 'kebijakan-refund'" class="lp-legal-card card">
    <header class="lp-legal-head">
      <span class="lp-legal-eyebrow">✦ Perlindungan Pelanggan</span>
      <h1 class="lp-legal-h1">Kebijakan Refund (Pengembalian Dana)</h1>
      <p class="lp-legal-meta">Diperbarui: November 2026 · Soulmate Wedding Planner</p>
    </header>
    <div class="lp-legal-sections">
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">01</span> Prinsip Umum</h2>
        <p class="lp-legal-p">Soulmate Wedding Planner menyediakan <strong>masa coba gratis 2 hari penuh</strong> agar calon pengguna dapat mencoba seluruh fitur aplikasi sebelum melakukan pembayaran aktivasi sebesar Rp59.000.</p>
      </section>
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">02</span> Kondisi Pengembalian Dana (100% Refund)</h2>
        <p class="lp-legal-p">Pengguna berhak mengajukan pengembalian dana penuh apabila mengalami salah satu kondisi berikut:</p>
        <ul class="lp-legal-list">
          <li><strong>Pembayaran Ganda (Double Payment):</strong> Terjadi pemotongan dana lebih dari satu kali untuk satu akun pada transaksi yang sama.</li>
          <li><strong>Akun Tidak Aktif:</strong> Dana telah berhasil terpotong melalui QRIS iPaymu namun status akun belum aktif melebihi 1×24 jam setelah konfirmasi.</li>
          <li><strong>Gangguan Teknis Sistem:</strong> Terjadi kendala teknis kritis dari pihak Soulmate Wedding Planner yang menyebabkan aplikasi tidak dapat digunakan sama sekali dan tidak terselesaikan dalam 3×24 jam sejak laporan diterima.</li>
        </ul>
      </section>
      <section class="lp-legal-sec">
        <h2 class="lp-legal-h2"><span class="lp-legal-num">03</span> Prosedur Pengajuan Refund</h2>
        <ol class="lp-legal-olist">
          <li>Kirim permohonan maksimal <strong>7 hari kalender</strong> sejak tanggal transaksi ke email <a href="mailto:Dimassurya460@gmail.com">Dimassurya460@gmail.com</a> atau WhatsApp <a :href="waLink('Halo Admin Soulmate, saya ingin mengajukan verifikasi/refund transaksi.')" target="_blank" rel="noopener noreferrer">081234500807</a>.</li>
          <li>Sertakan: email akun terdaftar, tanggal &amp; nominal transaksi, serta tangkapan layar bukti pembayaran QRIS.</li>
          <li>Tim kami akan memverifikasi data maksimal dalam <strong>2 hari kerja</strong>.</li>
          <li>Dana yang disetujui akan dikembalikan ke rekening bank atau e-wallet asal dalam waktu <strong>3–7 hari kerja</strong>.</li>
        </ol>
      </section>
    </div>
  </article>

  <article v-else-if="activePage === 'faq'" class="lp-legal-card card">
    <header class="lp-legal-head">
      <span class="lp-legal-eyebrow">✦ Pertanyaan Umum</span>
      <h1 class="lp-legal-h1">FAQ — Pertanyaan yang Sering Diajukan</h1>
      <p class="lp-legal-meta">Jawaban cepat seputar penggunaan, pembayaran QRIS iPaymu, dan kolaborasi pasangan.</p>
    </header>
    <div class="lp-legal-faq-list">
      <div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 0" @click="openFaq = openFaq === 0 ? -1 : 0"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah Soulmate perlu diinstal? Bisa di iPhone?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 0 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 0 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Tidak wajib — Soulmate adalah web app yang langsung jalan di browser HP &amp; laptop. Di Android bisa ketuk &ldquo;Install Aplikasi&rdquo; di menu ☰, sedangkan di iPhone buka lewat Safari → Bagikan → &ldquo;Tambahkan ke Layar Utama&rdquo;.</p></div></div></div>
      <div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 1" @click="openFaq = openFaq === 1 ? -1 : 1"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Bagaimana cara bayar &amp; aktivasinya?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 1 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 1 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Pembayaran menggunakan QRIS melalui iPaymu — cukup scan lewat e-wallet atau m-banking apa saja. Begitu terkonfirmasi, akun langsung aktif otomatis tanpa perlu tunggu admin.</p></div></div></div>
      <div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 2" @click="openFaq = openFaq === 2 ? -1 : 2"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah ada masa coba gratis?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 2 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 2 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Ya. Kamu mendapat masa coba gratis 2 hari penuh untuk mencoba seluruh fitur Soulmate Planner sebelum memutuskan aktivasi permanen.</p></div></div></div>
      <div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 3" @click="openFaq = openFaq === 3 ? -1 : 3"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah harga Rp59.000 berlaku selamanya?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 3 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 3 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Rp59.000 adalah harga promo saat ini (dari Rp119.000) untuk akses penuh sekali bayar selamanya tanpa biaya bulanan.</p></div></div></div>
      <div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 4" @click="openFaq = openFaq === 4 ? -1 : 4"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah data pernikahan saya aman?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 4 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 4 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Aman. Setiap data terkunci per akun dengan Row Level Security sehingga hanya bisa diakses oleh kamu dan pasanganmu setelah login.</p></div></div></div>
      <div class="lp-faq-card card overflow-hidden p-0"><button type="button" class="lp-faq-btn flex w-full items-center justify-between gap-3 text-left transition hover:bg-cream/40" :aria-expanded="openFaq === 5" @click="openFaq = openFaq === 5 ? -1 : 5"><span class="lp-faq-q font-display font-bold text-burgundy-deep">Apakah pasangan saya harus bayar lagi?</span><span class="lp-faq-ico grid shrink-0 place-items-center rounded-full bg-cream text-burgundy-mid ring-1 ring-gold-warm/25 transition-transform duration-300" :class="openFaq === 5 ? 'rotate-45' : ''"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5 rotate-45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></span></button><div class="grid transition-all duration-300 ease-out" :class="openFaq === 5 ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"><div class="overflow-hidden"><p class="lp-faq-a leading-relaxed text-ink/70">Tidak! Cukup 1x bayar Rp59.000 untuk berdua. Kamu bisa langsung mengundang pasanganmu lewat fitur Kolaborasi Pasangan secara gratis.</p></div></div></div>
    </div>
  </article>

  <article v-else-if="activePage === 'kontak'" class="lp-legal-card card">
    <header class="lp-legal-head">
      <span class="lp-legal-eyebrow">✦ Informasi Usaha &amp; Bantuan</span>
      <h1 class="lp-legal-h1">Kontak Soulmate Wedding Planner</h1>
      <p class="lp-legal-meta">Hubungi kami untuk bantuan penggunaan aplikasi, konfirmasi pembayaran, atau pengajuan refund.</p>
    </header>
    <div class="lp-kontak-grid">
      <div class="lp-kontak-box">
        <p class="lp-kontak-lbl">Nama Usaha</p>
        <p class="lp-kontak-val">Soulmate Wedding Planner</p>
      </div>
      <div class="lp-kontak-box">
        <p class="lp-kontak-lbl">Email Resmi</p>
        <a href="mailto:Dimassurya460@gmail.com" class="lp-kontak-val lp-kontak-link">Dimassurya460@gmail.com</a>
      </div>
      <div class="lp-kontak-box">
        <p class="lp-kontak-lbl">Nomor Telepon / WhatsApp</p>
        <a href="tel:+6281234500807" class="lp-kontak-val lp-kontak-link">081234500807 (+62 812-3450-0807)</a>
      </div>
      <div class="lp-kontak-box">
        <p class="lp-kontak-lbl">Jam Operasional</p>
        <p class="lp-kontak-val">Senin – Minggu, 09.00 – 21.00 WIB</p>
      </div>
      <div class="lp-kontak-box lp-kontak-full">
        <p class="lp-kontak-lbl">Alamat Usaha</p>
        <p class="lp-kontak-val">Simo Gunung Baru Jaya Blok E 58A, Surabaya, Kecamatan Sawahan, Kelurahan Putat Jaya 60255 Indonesia</p>
      </div>
    </div>
    <div class="lp-kontak-actions">
      <a href="mailto:Dimassurya460@gmail.com" class="lp-legal-cta-primary">✉️ Kirim Email</a>
      <a :href="waLink('Halo Admin Soulmate Wedding Planner, saya ingin bertanya mengenai layanan.')" target="_blank" rel="noopener noreferrer" class="lp-legal-cta-ghost">💬 Chat via WhatsApp</a>
    </div>
  </article>
</main>
<footer class="border-t border-gold-warm/15 bg-white/55 pb-20 md:pb-0"><div class="mx-auto max-w-6xl px-5 py-12"><div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_1.3fr]"><div><div class="flex items-center gap-2.5"><BrandLogo :size="36" class="shrink-0" /><span class="flex flex-col leading-none"><span class="font-script text-2xl text-burgundy-deep">Soulmate</span><span class="text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-warm">Wedding Planner</span></span></div><p class="mt-4 max-w-xs text-sm leading-relaxed text-ink/60">Web app perencana pernikahan untuk pasangan Indonesia. Rapi, elegan, dan menemani sampai hari bahagia.</p></div><div><h3 class="font-display text-sm font-bold uppercase tracking-wider text-burgundy-deep">Jelajahi</h3><ul class="mt-4 space-y-2.5"><li><a href="#fitur" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click="openPage(null)">Fitur</a></li><li><a href="#cara-kerja" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click="openPage(null)">Cara Kerja</a></li><li><a href="#harga" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click="openPage(null)">Harga</a></li><li><a href="#faq" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click="openPage(null)">FAQ</a></li><li><a :href="appUrl" class="text-sm text-ink/65 transition hover:text-burgundy-mid">Masuk ke App</a></li></ul></div><div><h3 class="font-display text-sm font-bold uppercase tracking-wider text-burgundy-deep">Legal &amp; Bantuan</h3><ul class="mt-4 space-y-2.5"><li><a href="?page=syarat-ketentuan" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click.prevent="openPage('syarat-ketentuan')">Syarat &amp; Ketentuan</a></li><li><a href="?page=kebijakan-refund" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click.prevent="openPage('kebijakan-refund')">Kebijakan Refund</a></li><li><a href="?page=faq" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click.prevent="openPage('faq')">FAQ</a></li><li><a href="?page=kontak" class="text-sm text-ink/65 transition hover:text-burgundy-mid" @click.prevent="openPage('kontak')">Kontak</a></li></ul></div><div><h3 class="font-display text-sm font-bold uppercase tracking-wider text-burgundy-deep">Hubungi Kami</h3><ul class="mt-4 space-y-2.5 text-sm text-ink/65"><li class="font-semibold text-burgundy-deep">Soulmate Wedding Planner</li><li><a href="mailto:Dimassurya460@gmail.com" class="transition hover:text-burgundy-mid">✉️ Dimassurya460@gmail.com</a></li><li><a :href="waLink('Halo Admin Soulmate, saya tertarik dengan Soulmate Planner. Boleh info aktivasi & cara mulainya?')" target="_blank" rel="noopener noreferrer" class="transition hover:text-burgundy-mid">📞 081234500807 (+62 812-3450-0807)</a></li><li class="text-xs leading-relaxed text-ink/60">📍 Simo Gunung Baru Jaya Blok E 58A, Surabaya, Kecamatan Sawahan, Kelurahan Putat Jaya 60255 Indonesia</li></ul><a :href="appUrl" class="btn-primary mt-5 px-5 py-2.5 text-sm">Coba Gratis<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a></div></div><div class="mt-10 border-t border-gold-warm/15 pt-6"><div class="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left"><p class="text-xs text-ink/50">© 2026 Soulmate Wedding Planner. Dibuat dengan ♥ untuk pasangan Indonesia.</p><p class="text-xs text-ink/45">soulmateplanner.id</p></div></div></div></footer>
  </div>
  <div v-if="scrolled" class="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-gold-warm/25 bg-cream/95 px-4 py-3 shadow-glow backdrop-blur-md md:hidden">
    <div>
      <p class="text-[11px] font-semibold uppercase tracking-wider text-gold-warm">1x Bayar Berdua</p>
      <p class="font-display text-lg font-bold leading-tight text-burgundy-deep">Rp59.000 <span class="text-xs font-normal text-ink/45 line-through">Rp119.000</span></p>
    </div>
    <a :href="appUrl" class="btn-primary px-4 py-2.5 text-xs">Coba Gratis 2 Hari →</a>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BrandLogo from '../components/BrandLogo.vue'
import LandingAppPreview from '../components/LandingAppPreview.vue'
import '../assets/landing.css'

defineProps({
  appUrl: { type: String, default: 'https://wedding-planner-ruddy-six.vercel.app/' },
})

const scrolled = ref(false)
const mobileMenuOpen = ref(false)
const heroPreview = ref(8)
const previewModules = [
  { id: 8, icon: '🏠', label: 'Home', desc: 'Countdown & aktivitas hari ini' },
  { id: 3, icon: '👥', label: 'Tamu', desc: 'RSVP, hampers & estimasi tamu' },
  { id: 5, icon: '🤝', label: 'Vendor', desc: 'Status, kapasitas & auto-budget' },
  { id: 0, icon: '💰', label: 'Budget', desc: 'Total biaya, cicilan & termin DP' },
  { id: 1, icon: '🏦', label: 'Tabungan', desc: 'Saldo nikah, arus kas & target dana' },
  { id: 2, icon: '📝', label: 'Checklist', desc: 'Daftar tugas, filter & Export PDF' },
  { id: 7, icon: '💍', label: 'Mahar & Seserahan', desc: 'Hantaran, mahar & Export PDF' },
  { id: 6, icon: '📄', label: 'Dokumen Nikah', desc: 'Syarat KUA lengkap & Export PDF' },
  { id: 4, icon: '📅', label: 'Timeline', desc: 'Linimasa jadwal & jatuh tempo' },
  { id: 10, icon: '⏱️', label: 'Rundown Hari H', desc: 'Susunan acara, Salin WA & PDF' },
  { id: 9, icon: '💕', label: 'Kolaborasi', desc: 'Kelola bareng pasangan real-time' },
]
const activePreview = ref(8) // Default: Home
const LEGAL_PAGES = ['syarat-ketentuan', 'kebijakan-refund', 'faq', 'kontak']
const _initPage = new URLSearchParams(window.location.search).get('page')
const activePage = ref(LEGAL_PAGES.includes(_initPage) ? _initPage : null)

function openPage(page) {
  activePage.value = LEGAL_PAGES.includes(page) ? page : null
  const url = new URL(window.location.href)
  if (activePage.value) {
    url.searchParams.set('page', activePage.value)
  } else {
    url.searchParams.delete('page')
  }
  window.history.pushState({}, '', url.toString())
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onPopState() {
  const p = new URLSearchParams(window.location.search).get('page')
  activePage.value = LEGAL_PAGES.includes(p) ? p : null
}

const openFaq = ref(0)
const simStep = ref(0)
let simTimer = null

function nextSim() {
  simStep.value = (simStep.value + 1) % 3
}

function onScroll() {
  scrolled.value = window.scrollY > 16
}

let revealObserver = null

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('popstate', onPopState)
  onScroll()
  simTimer = setInterval(() => {
    simStep.value = (simStep.value + 1) % 3
  }, 2600)

  const targets = document.querySelectorAll('.lp-root main section:not(#top), .lp-root article.card, .lp-root #cara-kerja ol > li')
  if (typeof IntersectionObserver !== 'undefined') {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    )
    targets.forEach((el, idx) => {
      el.classList.add('lp-reveal')
      if (el.matches('article.card, #cara-kerja ol > li')) {
        el.style.transitionDelay = `${(idx % 3) * 75}ms`
      }
      revealObserver.observe(el)
    })
  } else {
    targets.forEach((el) => el.classList.add('lp-reveal', 'is-visible'))
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('popstate', onPopState)
  if (simTimer) clearInterval(simTimer)
  revealObserver?.disconnect()
})

const WA_NUMBER = '6281234500807'
function waLink(text) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}
</script>

<style scoped>
/* Override global `header { padding: 40px 20px 26px; text-align: center }` from styles.css */
.lp-root {
  overflow-x: clip;
  max-width: 100%;
}
.lp-header {
  padding: 0;
  text-align: left;
}
.lp-video-wrap {
  position: relative;
  z-index: 10;
}
.lp-video-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  background: rgba(110, 21, 26, 0.08);
  border: 1px solid rgba(205, 159, 101, 0.45);
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 700;
  color: #6E151A;
  letter-spacing: 0.03em;
}
.lp-video-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 20px;
  border: 2px solid rgba(205, 159, 101, 0.5);
  background: #240808;
  box-shadow: 0 20px 44px rgba(110, 21, 26, 0.18);
}
.lp-video-el {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.lp-fitur-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  width: 100%;
}
@media (min-width: 640px) {
  .lp-fitur-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (min-width: 1024px) {
  .lp-fitur-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.lp-fitur-card {
  min-width: 0;
  max-width: 100%;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}
@media (max-width: 639px) {
  .lp-fitur-card {
    padding: 16px !important;
  }
}
.lp-app-frame {
  background: #EDEBDD;
  border: 1px solid #DDD0C4;
  border-radius: 16px;
  padding: 10px;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
}
.lp-app-hero {
  background: linear-gradient(135deg, #6E151A, #810100);
  color: #FFFEF9;
  border-radius: 13px;
  padding: 10px 11px;
  box-shadow: 0 4px 12px rgba(110, 21, 26, 0.16);
}
.lp-hero-kicker {
  font-size: 9.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(240, 230, 203, 0.92);
}
.lp-t-title { font-size: 11px; line-height: 1.3; }
.lp-t-xs { font-size: 9.5px; line-height: 1.3; }
.lp-t-xxs { font-size: 9px; line-height: 1.25; }
.lp-t-stat { font-size: 10.5px; line-height: 1.25; }
.lp-t-hero-val { font-size: 20px; line-height: 1.15; }
.lp-hm-script {
  font-family: 'Great Vibes', cursive;
  font-size: 19px;
  line-height: 1.1;
  color: #F0E6CB;
  margin: 2px 0;
}
.lp-hm-count-box {
  border-radius: 12px;
  border: 1px solid rgba(240, 230, 203, 0.3);
  background: rgba(255, 255, 255, 0.12);
  padding: 6px 10px;
}
.lp-price-btn {
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.25;
}
.lp-price-btn-wa {
  padding: 10px 16px;
  font-size: 13px;
  line-height: 1.25;
}
.lp-faq-title {
  font-size: clamp(1.45rem, 5.2vw, 2.25rem);
  line-height: 1.15;
}
.lp-faq-card {
  border-radius: 16px;
  padding: 0 !important;
}
.lp-faq-btn {
  padding: 12px 14px;
}
.lp-faq-q {
  font-size: 13.5px;
  line-height: 1.35;
}
.lp-faq-a {
  padding: 0 14px 12px;
  font-size: 12.5px;
  line-height: 1.55;
}
.lp-faq-ico {
  width: 24px;
  height: 24px;
}
.lp-legal-main {
  max-width: 820px;
  margin: 0 auto;
  padding: 20px 16px 56px;
}
.lp-legal-nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
}
.lp-legal-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.lp-legal-back {
  border-radius: 9999px;
  border: 1px solid rgba(205, 159, 101, 0.55);
  background: #FFFEF9;
  color: #6E151A;
  padding: 7px 14px;
  font-size: 12.5px;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(36, 8, 8, 0.04);
}
.lp-legal-back:hover {
  background: #6E151A;
  color: #FFFEF9;
}
.lp-legal-tab {
  border-radius: 9999px;
  border: 1px solid #DDD0C4;
  background: rgba(255, 255, 255, 0.85);
  color: #5b4343;
  padding: 7px 13px;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.2s ease;
}
.lp-legal-tab.active {
  background: #6E151A;
  border-color: #6E151A;
  color: #FFFEF9;
  box-shadow: 0 4px 12px rgba(110, 21, 26, 0.18);
}
.lp-legal-card {
  padding: 22px 18px !important;
  border-radius: 22px !important;
}
.lp-legal-head {
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(205, 159, 101, 0.3);
}
.lp-legal-eyebrow {
  display: inline-block;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #B58240;
}
.lp-legal-h1 {
  margin-top: 6px;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(1.65rem, 5.5vw, 2.35rem);
  font-weight: 700;
  line-height: 1.15;
  color: #6E151A;
}
.lp-legal-meta {
  margin-top: 6px;
  font-size: 12px;
  color: #8C7272;
}
.lp-legal-sections {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.lp-legal-sec {
  background: #FAF7F1;
  border: 1px solid #EAE0D2;
  border-radius: 14px;
  padding: 14px 15px;
}
.lp-legal-h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: #6E151A;
  margin-bottom: 8px;
  line-height: 1.35;
}
.lp-legal-num {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border-radius: 7px;
  background: rgba(110, 21, 26, 0.1);
  color: #6E151A;
  font-size: 11px;
  font-weight: 700;
}
.lp-legal-p {
  font-size: 13.5px;
  line-height: 1.65;
  color: #3A2A2F;
}
.lp-legal-p a,
.lp-legal-list a,
.lp-legal-olist a,
.lp-legal-linkbtn {
  color: #6E151A;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.lp-legal-list,
.lp-legal-olist {
  margin-top: 6px;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
  line-height: 1.65;
  color: #3A2A2F;
}
.lp-legal-list { list-style: disc; }
.lp-legal-olist { list-style: decimal; }
.lp-legal-faq-list {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.lp-kontak-grid {
  margin-top: 18px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}
.lp-kontak-box {
  background: #FAF7F1;
  border: 1px solid #EAE0D2;
  border-radius: 14px;
  padding: 13px 15px;
}
.lp-kontak-lbl {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9C7575;
}
.lp-kontak-val {
  display: block;
  margin-top: 4px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.5;
  color: #240808;
  word-break: break-word;
}
.lp-kontak-link {
  color: #6E151A;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.lp-kontak-actions {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.lp-legal-cta-primary,
.lp-legal-cta-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s ease;
}
.lp-legal-cta-primary {
  background: #6E151A;
  color: #FFFEF9;
}
.lp-legal-cta-ghost {
  border: 1px solid #DDD0C4;
  background: #FFFEF9;
  color: #6E151A;
}
@media (min-width: 640px) {
  .lp-legal-main { padding: 36px 20px 72px; }
  .lp-legal-nav { flex-direction: row; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .lp-legal-card { padding: 34px 36px !important; }
  .lp-legal-sec { padding: 18px 20px; }
  .lp-legal-h2 { font-size: 15.5px; }
  .lp-legal-p, .lp-legal-list, .lp-legal-olist { font-size: 14px; }
  .lp-kontak-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lp-kontak-full { grid-column: span 2; }
  .lp-faq-card { border-radius: 20px; }
  .lp-faq-btn { padding: 18px 22px; }
  .lp-faq-q { font-size: 17px; }
  .lp-faq-a { padding: 0 22px 18px; font-size: 14px; }
  .lp-faq-ico { width: 32px; height: 32px; }
}
.lp-app-card {
  background: #FFFEF9;
  border: 1px solid #DDD0C4;
  border-radius: 11px;
  padding: 8px 10px;
  box-shadow: 0 1px 2px rgba(36, 8, 8, 0.04);
  transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease;
  min-width: 0;
}
.lp-card-active {
  border-color: #CD9F65;
  box-shadow: 0 0 0 2px rgba(205, 159, 101, 0.18), 0 4px 10px rgba(36, 8, 8, 0.06);
}
.lp-st-ok {
  background: #EBF5E6;
  color: #2B5010;
}
.lp-st-warn {
  background: #FDF3DF;
  color: #8C6214;
}
.lp-chev {
  display: inline-block;
  font-size: 12px;
  line-height: 1;
  color: #9C7575;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.lp-chev.open {
  transform: rotate(180deg);
  color: #6E151A;
}
.lp-dropdown-body {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
}
.lp-dropdown-body.open {
  max-height: 90px;
  opacity: 1;
}
.lp-mini-chip {
  border-radius: 9999px;
  border: 1px solid #DDD0C4;
  background: #FFFEF9;
  color: #9C7575;
  padding: 2px 8px;
  font-size: 9px;
  font-weight: 600;
  transition: all 0.3s ease;
}
.lp-mini-chip.active {
  background: #6E151A;
  border-color: #6E151A;
  color: #FFFEF9;
}
.lp-chk {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border-radius: 5px;
  border: 1.5px solid #DDD0C4;
  font-size: 9px;
  font-weight: 700;
  transition: all 0.3s ease;
}
.lp-chk.done {
  background: #6E151A;
  border-color: #6E151A;
  color: #FFFEF9;
}
.lp-feat-ico {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  background: rgba(110, 21, 26, 0.08);
  border: 1px solid rgba(205, 159, 101, 0.25);
  font-size: 18px;
}
.lp-pill-pop {
  animation: lpPillPop 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  background: rgba(240, 230, 203, 0.25) !important;
  border-color: #F0E6CB !important;
}
@keyframes lpPillPop {
  0% { transform: scale(0.9); }
  50% { transform: scale(1.06); }
  100% { transform: scale(1); }
}
.lp-price-badge {
  padding: 6px 14px;
  font-size: 10.5px;
  line-height: 1.2;
  white-space: nowrap;
}
.lp-price-card {
  padding-top: 46px;
}
.lp-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 6px 12px;
}
.lp-price-old {
  font-size: 16px;
}
.lp-price-main {
  font-size: clamp(2.15rem, 9vw, 3rem);
}
.lp-mini-pill {
  flex-shrink: 0;
  border-radius: 9999px;
  padding: 2px 7px;
  font-size: 9px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
}
.lp-mini-tag {
  flex-shrink: 0;
  border-radius: 4px;
  padding: 1.5px 5px;
  font-size: 8.5px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
}
.lp-mini-hero-pill {
  flex-shrink: 0;
  border-radius: 9999px;
  border: 1px solid rgba(232, 196, 88, 0.45);
  background: rgba(255, 255, 255, 0.14);
  padding: 2px 7px;
  font-size: 9px;
  font-weight: 600;
  line-height: 1.25;
  color: #e8c458;
  white-space: nowrap;
}
.lp-mini-kicker {
  font-size: 8.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  line-height: 1.2;
}
.lp-mini-num {
  display: block;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.05;
}
.lp-mini-sub {
  display: block;
  font-size: 9px;
  line-height: 1.25;
}
.lp-mini-bar-fill {
  transition: width 0.65s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s ease;
}
.lp-sim-flash {
  border-color: rgba(59, 109, 17, 0.35) !important;
  box-shadow: 0 0 0 2px rgba(59, 109, 17, 0.12);
}
.lp-sim-num {
  transition: opacity 0.25s ease, color 0.3s ease;
}
.lp-pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: #2b5010;
  animation: lpPulseDot 1.6s ease-in-out infinite;
}
@keyframes lpPulseDot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.75); }
}
.lp-cmp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 38px;
  align-items: stretch;
}
.lp-cmp-card {
  position: relative;
  border-radius: 24px;
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.lp-cmp-old {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(58, 42, 47, 0.12);
  color: rgba(45, 29, 34, 0.72);
}
.lp-cmp-new {
  background: linear-gradient(155deg, #6E151A 0%, #4d0e12 100%);
  border: 1.5px solid #CD9F65;
  color: #FBF7F2;
  box-shadow: 0 20px 44px rgba(110, 21, 26, 0.24);
}
.lp-cmp-badge {
  position: absolute;
  top: -12px;
  right: 22px;
  background: #CD9F65;
  color: #3a0b0e;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 4px 12px;
  border-radius: 999px;
  box-shadow: 0 6px 14px rgba(36, 8, 8, 0.16);
}
.lp-cmp-head { display: flex; flex-direction: column; gap: 6px; }
.lp-cmp-tag {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
}
.lp-cmp-tag.old { color: rgba(45, 29, 34, 0.45); }
.lp-cmp-tag.new { color: #E5C99A; }
.lp-cmp-head h3 {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
}
.lp-cmp-old .lp-cmp-head h3 { color: #5b4343; }
.lp-cmp-new .lp-cmp-head h3 { color: #fff; }
.lp-cmp-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 13px; font-size: 14px; line-height: 1.5; }
.lp-cmp-list li { display: flex; align-items: flex-start; gap: 10px; }
.lp-ico {
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  margin-top: 1px;
}
.lp-ico.bad { background: rgba(179, 46, 51, 0.12); color: #B32E33; }
.lp-ico.good { background: rgba(205, 159, 101, 0.25); color: #F2D7A8; }

.lp-testi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 32px;
}
.lp-testi-card {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(205, 159, 101, 0.28);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(36, 8, 8, 0.04);
}
.lp-testi-who { font-size: 12px; font-weight: 700; color: #B58240; margin: 0; }
.lp-testi-txt { font-size: 13.5px; line-height: 1.6; color: rgba(45, 29, 34, 0.78); margin: 10px 0 0; }

@media (max-width: 768px) {
  .lp-cmp-grid { grid-template-columns: 1fr; }
  .lp-testi-grid { grid-template-columns: 1fr; }
}
</style>
