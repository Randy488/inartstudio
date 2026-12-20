
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Ruler, ShieldCheck } from "lucide-react";

const sizes = [
  { id: "small", name: "Small", dimensions: "29,7 × 16,7 cm", note: "Untuk ruang personal atau sudut kecil." },
  { id: "medium", name: "Medium", dimensions: "42 × 23,6 cm", note: "Ukuran seimbang untuk dinding rumah." },
  { id: "premium", name: "Premium", dimensions: "60 × 33,75 cm", note: "Lebih menonjol sebagai focal point." },
  { id: "collector", name: "Collector", dimensions: "140 × 78,8 cm", note: "Format besar untuk presentasi istimewa." },
];

export default function ProductPage() {
  const [selected, setSelected] = useState("medium");
  const [copied, setCopied] = useState(false);
  const choice = sizes.find((s) => s.id === selected)!;

  const inquiry = `Saya tertarik dengan karya Hasbunallah. Pilihan ukuran: ${choice.name} (${choice.dimensions}). Mohon informasi harga, material, finishing, dan estimasi produksi.`;

  const whatsappUrl = `https://wa.me/62895634978037?text=${encodeURIComponent(inquiry)}`;
  async function copyInquiry() {
    try {
      await navigator.clipboard.writeText(inquiry);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#071b16] text-[#f7f3e9]">
      <header className="border-b border-[#d8bd78]/15">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="InArtStudio" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-serif text-lg tracking-[0.18em] text-[#e5c779]">INARTSTUDIO</span>
          </Link>
          <Link href="/#koleksi" className="text-xs text-white/60 hover:text-[#e5c779]">
            Kembali ke koleksi
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
        <Link href="/#koleksi" className="inline-flex items-center gap-2 text-xs text-white/55 hover:text-[#e5c779]">
          <ArrowLeft size={15} /> Semua koleksi
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <div>
            <div className="border border-[#d8bd78]/35 bg-[#0b2a20] p-2 sm:p-4">
              <img
                src="/hasbunallah-web.webp"
                alt="Hasbunallahu wa ni'mal wakil — InArtStudio"
                className="w-full object-contain"
              />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-[#d8bd78]">
              Featured artwork · InArtStudio
            </p>
          </div>

          <section>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d8bd78]">
              Fine Art · Islamic Calligraphy
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#fffaf0] sm:text-5xl">
              Hasbunallah
            </h1>
            <p className="mt-4 font-serif text-xl italic text-[#e5c779]">
              Hasbunallāhu wa ni&apos;mal-wakīl
            </p>
            <p className="mt-5 text-sm leading-8 text-white/65">
              Sebuah karya yang mengangkat makna tawakal dan keyakinan
              bahwa Allah adalah sebaik-baik tempat berserah diri,
              Pelindung, dan Penolong. Kaligrafi emas berpadu dengan
              suasana langit yang lembut dan cahaya matahari.
            </p>

            <div className="mt-8 border-y border-white/10 py-7">
              <div className="flex items-center gap-2 text-sm font-medium text-[#f4e7c4]">
                <Ruler size={17} className="text-[#d8bd78]" /> Pilih ukuran karya
              </div>
              <p className="mt-2 text-xs leading-6 text-white/45">
                Pilih ukuran untuk melihat ringkasan spesifikasi pilihan Anda.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {sizes.map((size) => {
                  const active = selected === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelected(size.id)}
                      aria-pressed={active}
                      className={`border p-4 text-left transition ${
                        active
                          ? "border-[#d8bd78] bg-[#d8bd78]/10"
                          : "border-white/15 bg-white/[0.02] hover:border-[#d8bd78]/55"
                      }`}
                    >
                      <span className="block font-serif text-xl text-[#f4e7c4]">
                        {size.name}
                      </span>
                      <span className="mt-2 block text-xs text-white/70">
                        {size.dimensions}
                      </span>
                      {active && (
                        <span className="mt-3 inline-flex items-center gap-1 text-[10px] text-[#e5c779]">
                          <Check size={12} /> Dipilih
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 bg-[#0c2a20] p-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#d8bd78]">
                  Pilihan Anda
                </p>
                <p className="mt-2 font-serif text-2xl text-[#fffaf0]">
                  {choice.name}
                </p>
                <p className="mt-1 text-sm text-white/70">
                  {choice.dimensions}
                </p>
                <p className="mt-3 text-xs leading-6 text-white/50">
                  {choice.note}
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-start gap-3 text-xs leading-6 text-white/55">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#d8bd78]" />
              Harga, jenis kertas, finishing, opsi frame, dan estimasi produksi
              akan dikonfirmasi sebelum pemesanan. Ukuran di atas merupakan
              usulan awal yang masih perlu persetujuan spesifikasi produksi.
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-[#25D366] px-6 py-4 text-[10px] font-bold tracking-[0.16em] text-[#071b16] hover:bg-[#55df86]"
            >
              PESAN VIA WHATSAPP
            </a>
            <button
              type="button"
              onClick={copyInquiry}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-[#d8bd78] px-6 py-4 text-[10px] font-bold tracking-[0.16em] text-[#10251d] hover:bg-[#f1dfaa]"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "DETAIL PILIHAN TERSALIN" : "SALIN DETAIL UNTUK KONSULTASI"}
            </button>

            <p className="mt-3 text-center text-[10px] leading-5 text-white/35">
              Salin ringkasan pilihan ukuran ini, lalu kirim melalui kanal
              konsultasi InArtStudio setelah kontak resmi tersedia.
            </p>
          </section>
        </div>
      </div>

      <footer className="mt-10 border-t border-white/10 bg-[#04130f] py-7 text-center">
        <p className="text-[10px] tracking-[0.14em] text-white/35">
          © {new Date().getFullYear()} InArtStudio. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
