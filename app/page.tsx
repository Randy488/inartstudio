
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  Frame,
  MessageCircle,
} from "lucide-react";

const links = [
  { label: "Koleksi", href: "#koleksi" },
  { label: "Kualitas", href: "#kualitas" },
  { label: "Tentang", href: "#tentang" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#071b16] text-[#f7f3e9]">

      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d8bd78]/15 bg-[#071b16]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">

          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="InArtStudio"
              className="h-10 w-10 rounded-full object-cover"
            />

            <span className="font-serif text-lg tracking-[0.18em] text-[#e5c779]">
              INARTSTUDIO
            </span>
          </a>

          <nav className="hidden gap-9 md:flex">
            {links.map((x) => (
              <a
                key={x.href}
                href={x.href}
                className="text-xs uppercase tracking-[0.2em] text-white/65 hover:text-[#e5c779]"
              >
                {x.label}
              </a>
            ))}
          </nav>

          <a
            href="#kontak"
            className="hidden border border-[#d8bd78]/60 px-5 py-3 text-[10px] tracking-[0.2em] text-[#e5c779] transition hover:bg-[#d8bd78] hover:text-[#071b16] sm:inline-flex"
          >
            HUBUNGI KAMI
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 text-[#e5c779] md:hidden"
            aria-label="Buka atau tutup menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-white/10 bg-[#071b16] px-6 py-6 md:hidden">
            {links.map((x) => (
              <a
                key={x.href}
                href={x.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-white/75"
              >
                {x.label}
              </a>
            ))}

            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-[0.2em] text-[#e5c779]"
            >
              HUBUNGI KAMI
            </a>
          </nav>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[760px] items-center pt-28 md:min-h-[850px]">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(34,112,82,0.34),transparent_58%),linear-gradient(180deg,#0b2b20_0%,#071b16_75%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-24 pt-10 md:grid-cols-[1.05fr_0.95fr] md:px-8">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="text-center md:text-left"
          >

            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#e5c779] sm:text-xs">
              Fine Art · Islamic Calligraphy
            </p>

            <h1 className="w-full max-w-full font-serif text-[clamp(2.25rem,9.5vw,3rem)] leading-[1.12] text-[#fffaf0] sm:text-6xl lg:text-7xl">
              Seni yang
              <br />
              <span className="italic text-[#e5c779]">
                menghadirkan
              </span>
              <br />
              makna.
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/65 sm:text-base md:mx-0">
              Karya kaligrafi Islami yang dirancang dengan perhatian
              pada keindahan, material, dan makna — untuk ruang
              yang ingin Anda isi dengan sesuatu yang lebih berarti.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">

              <a
                href="#koleksi"
                className="inline-flex items-center justify-center gap-3 bg-[#d8bd78] px-7 py-4 text-[11px] font-bold tracking-[0.16em] text-[#10251d] hover:bg-[#f1dfaa]"
              >
                JELAJAHI KOLEKSI
                <ArrowRight size={16} />
              </a>

              <a
                href="#tentang"
                className="inline-flex items-center justify-center border border-white/25 px-7 py-4 text-[11px] tracking-[0.16em] text-white/85 hover:border-[#d8bd78] hover:text-[#e5c779]"
              >
                KISAH KAMI
              </a>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[620px]"
          >

            <div className="absolute -inset-4 border border-[#d8bd78]/20 md:-inset-6" />

            <div className="relative border border-[#d8bd78]/45 bg-[#0d3024] p-2 shadow-2xl">

              <img
                src="/karya1.png"
                alt="Kaligrafi Innallaha ma'as sabirin"
                className="aspect-video w-full object-cover"
              />

              <div className="flex items-center justify-between px-3 py-4 sm:px-5">

                <div>
                  <p className="font-serif text-lg text-[#e5c779] sm:text-xl">
                    Kesabaran Bersama Allah
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/50">
                    Featured artwork
                  </p>
                </div>

                <Sparkles className="text-[#d8bd78]" size={20} />

              </div>
            </div>

          </motion.div>

        </div>
      </section>

      {/* COLLECTION SECTION */}
      <section
        id="koleksi"
        className="scroll-mt-24 bg-[#f4f0e6] py-24 text-[#173126]"
      >

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#987b3f]">
              Pilihan karya
            </p>

            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
              Koleksi unggulan
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#52645a]">
              Setiap karya membawa pesan dan karakter visual tersendiri.
              Temukan karya yang paling dekat dengan hati Anda.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {/* KARYA 01 — KESABARAN */}
            <article className="flex flex-col overflow-hidden border border-[#d8d0bd] bg-[#fbf9f3]">

              <div className="flex aspect-[16/10] items-center bg-[#0a2a20] p-3">
                <img
                  src="/karya1.png"
                  alt="Kesabaran Bersama Allah"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#987b3f]">
                  Featured artwork · 01
                </p>

                <h3 className="mt-4 font-serif text-2xl leading-tight">
                  Kesabaran Bersama Allah
                </h3>

                <p className="mt-3 font-serif text-base italic text-[#987b3f]">
                  Innallaha ma&apos;as-sabirin
                </p>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#52645a]">
                  Sebuah pengingat tentang kesabaran dan keyakinan bahwa Allah
                  bersama orang-orang yang sabar.
                </p>

                <a
                  href="/koleksi/kesabaran"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[#173126] px-4 py-4 text-[10px] font-bold tracking-wider text-[#f3e5bd] hover:bg-[#987b3f]"
                >
                  LIHAT DETAIL & PILIH UKURAN
                  <ArrowRight size={15} />
                </a>

              </div>
            </article>

            {/* KARYA 02 — TALBIYAH */}
            <article className="flex flex-col overflow-hidden border border-[#d8d0bd] bg-[#fbf9f3]">

              <div className="flex aspect-[16/10] items-center bg-[#0a2a20] p-3">
                <img
                  src="/talbiyah-inartstudio-web.webp"
                  alt="Kaligrafi Talbiyah"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#987b3f]">
                  Featured artwork · 02
                </p>

                <h3 className="mt-4 font-serif text-2xl leading-tight">
                  Talbiyah
                </h3>

                {/* FULL TALBIYAH TRANSLITERATION */}
                <div className="mt-3 space-y-1 font-serif text-sm italic leading-relaxed text-[#987b3f] sm:text-base">
                  <p>Labbaika Allāhumma labbaik.</p>
                  <p>Labbaika lā syarīka laka labbaik.</p>
                  <p>Innal-ḥamda wan-ni‘mata laka wal-mulk.</p>
                  <p>Lā syarīka lak.</p>
                </div>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#52645a]">
                  Ungkapan pemenuhan panggilan Allah, divisualisasikan melalui
                  kaligrafi emas dan suasana spiritual perjalanan ibadah.
                </p>

                <a
                  href="/koleksi/talbiyah"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[#173126] px-4 py-4 text-[10px] font-bold tracking-wider text-[#f3e5bd] hover:bg-[#987b3f]"
                >
                  LIHAT DETAIL & PILIH UKURAN
                  <ArrowRight size={15} />
                </a>

              </div>
            </article>

            {/* KARYA 03 — HASBUNALLAH */}
            <article className="flex flex-col overflow-hidden border border-[#d8d0bd] bg-[#fbf9f3]">

              <div className="flex aspect-[16/10] items-center bg-[#0a2a20] p-3">
                <img
                  src="/hasbunallah-web.webp"
                  alt="Hasbunallahu wa ni'mal wakil"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#987b3f]">
                  Featured artwork · 03
                </p>

                <h3 className="mt-4 font-serif text-2xl leading-tight">
                  Hasbunallah
                </h3>

                <p className="mt-3 font-serif text-base italic text-[#987b3f]">
                  Hasbunallah wa ni&apos;mal wakil.
                  <br />
                  Ni&apos;mal maula wa ni&apos;man nashir.
                </p>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#52645a]">
                  Karya tentang tawakal, keyakinan, dan keteguhan hati
                  dalam berserah diri kepada Allah.
                </p>

                <a
                  href="/koleksi/hasbunallah"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[#173126] px-4 py-4 text-[10px] font-bold tracking-wider text-[#f3e5bd] hover:bg-[#987b3f]"
                >
                  LIHAT DETAIL & PILIH UKURAN
                  <ArrowRight size={15} />
                </a>

              </div>
            </article>

          </div>

          <p className="mt-8 text-center text-[10px] text-[#7b8178]">
            Setiap karya memiliki cerita dan karakter visual tersendiri.
          </p>

        </div>
      </section>

      {/* QUALITY SECTION */}
      <section
        id="kualitas"
        className="scroll-mt-24 bg-[#0b241b] py-24"
      >

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd78]">
              Dibuat dengan perhatian
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#fffaf0] sm:text-5xl">
              Keindahan ada pada detail
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60">
              Kami ingin setiap karya hadir dengan presentasi yang pantas
              untuk dinikmati dan dirawat dalam jangka panjang.
            </p>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">

            {[
              {
                icon: Sparkles,
                title: "Karya yang bermakna",
                body: "Setiap desain dikembangkan dengan perhatian pada komposisi, keterbacaan, dan pesan yang dibawanya.",
              },
              {
                icon: ShieldCheck,
                title: "Perhatian pada kualitas",
                body: "Informasi material, proses cetak, dan finishing akan dijelaskan secara transparan pada setiap produk.",
              },
              {
                icon: Frame,
                title: "Layak menjadi bagian ruang",
                body: "Karya dirancang untuk dinikmati sebagai bagian dari interior rumah maupun ruang personal.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border border-[#d8bd78]/20 p-8"
                >

                  <Icon className="text-[#d8bd78]" size={25} />

                  <h3 className="mt-6 font-serif text-2xl text-[#f4e7c4]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {item.body}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="tentang"
        className="scroll-mt-24 bg-[#e9e2d2] py-24 text-[#173126]"
      >

        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:items-center md:px-8">

          <div>

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#987b3f]">
              Tentang InArtStudio
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Bukan sekadar hiasan.
              <br />
              Sebuah pengingat.
            </h2>

          </div>

          <div className="text-sm leading-8 text-[#52645a]">

            <p>
              InArtStudio menghadirkan seni kaligrafi Islami sebagai karya
              visual yang menyatukan keindahan desain dan kedalaman makna.
            </p>

            <p className="mt-4">
              Kami percaya sebuah karya dapat memperindah ruang sekaligus
              menghadirkan pengingat yang dekat dengan kehidupan sehari-hari.
            </p>

          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="kontak"
        className="scroll-mt-24 bg-[#071b16] py-20"
      >

        <div className="mx-auto max-w-4xl px-5 text-center">

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd78]">
            Mulai percakapan
          </p>

          <h2 className="mt-4 font-serif text-4xl text-[#fffaf0] sm:text-5xl">
            Temukan karya yang bermakna bagi Anda.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">
            Tertarik dengan karya atau ingin mengetahui pilihan ukuran
            dan material? Hubungi tim InArtStudio melalui kanal resmi kami.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 border border-[#d8bd78]/40 px-6 py-4 text-xs text-[#e5c779]">
            <MessageCircle size={17} />
            Kanal pemesanan akan ditambahkan setelah kontak resmi dikonfirmasi.
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#04130f] py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row md:px-8">

          <div className="flex items-center gap-3">

            <img
              src="/logo.png"
              alt=""
              className="h-8 w-8 rounded-full"
            />

            <span className="font-serif text-sm tracking-[0.18em] text-[#d8bd78]">
              INARTSTUDIO
            </span>

          </div>

          <p className="text-[10px] tracking-[0.12em] text-white/35">
            © {new Date().getFullYear()} InArtStudio. All rights reserved.
          </p>

        </div>
      </footer>

    </main>
  );
}
