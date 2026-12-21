
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Ruler,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

const sizes = [
  {
    id: "small",
    name: "Small",
    dimensions: "29,7 × 16,7 cm",
    note: "Untuk ruang personal atau sudut kecil.",
  },
  {
    id: "medium",
    name: "Medium",
    dimensions: "42 × 23,6 cm",
    note: "Ukuran seimbang untuk dinding rumah.",
  },
  {
    id: "premium",
    name: "Premium",
    dimensions: "60 × 33,75 cm",
    note: "Lebih menonjol sebagai focal point.",
  },
  {
    id: "collector",
    name: "Collector",
    dimensions: "140 × 78,8 cm",
    note: "Format besar untuk presentasi istimewa.",
  },
];

const images = [
  {
    id: "artwork",
    label: "Original Artwork",
    description: "Tampilan karya asli",
    src: "/talbiyah-inartstudio-web.webp",
    alt: "Original Talbiyah calligraphy artwork by InArtStudio",
  },
  {
    id: "interior",
    label: "Interior Display",
    description: "Contemporary Grand Gallery",
    src: "/talbiyah-interior-mockup.webp",
    alt: "Talbiyah displayed in a grand contemporary living room",
  },
];

export default function TalbiyahPage() {
  const [selected, setSelected] = useState("medium");
  const [activeImage, setActiveImage] = useState("artwork");
  const [copied, setCopied] = useState(false);

  const choice = sizes.find((size) => size.id === selected)!;

  const currentImage =
    images.find((image) => image.id === activeImage) ?? images[0];

  const inquiry = `Saya tertarik dengan karya Talbiyah.

Pilihan ukuran: ${choice.name}
Dimensi: ${choice.dimensions}

Mohon informasi harga, material, finishing, dan estimasi produksi.

Terima kasih.`;

  const whatsappUrl = `https://wa.me/62895634978037?text=${encodeURIComponent(
    inquiry
  )}`;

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

      {/* HEADER */}
      <header className="border-b border-[#d8bd78]/15">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">

          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="InArtStudio"
              className="h-10 w-10 rounded-full object-cover"
            />

            <span className="font-serif text-lg tracking-[0.18em] text-[#e5c779]">
              INARTSTUDIO
            </span>
          </Link>

          <Link
            href="/#koleksi"
            className="text-xs text-white/60 transition hover:text-[#e5c779]"
          >
            Kembali ke koleksi
          </Link>

        </div>
      </header>

      {/* PRODUCT CONTENT */}
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">

        <Link
          href="/#koleksi"
          className="inline-flex items-center gap-2 text-xs text-white/55 transition hover:text-[#e5c779]"
        >
          <ArrowLeft size={15} />
          Semua koleksi
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">

          {/* IMAGE GALLERY */}
          <div>

            <div className="overflow-hidden border border-[#d8bd78]/35 bg-[#0b2a20]">

              {currentImage.id === "artwork" ? (
                <div className="flex min-h-[300px] items-center justify-center p-3 sm:p-4 md:min-h-[520px] md:p-8">
                  <img
                    src={currentImage.src}
                    alt={currentImage.alt}
                    className="max-h-[520px] w-full object-contain"
                  />
                </div>
              ) : (
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="aspect-[4/3] w-full object-cover md:aspect-[16/10]"
                />
              )}

            </div>

            {/* GALLERY THUMBNAILS */}
            <div className="mt-4 grid grid-cols-2 gap-3">

              {images.map((image) => {
                const active = activeImage === image.id;

                return (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveImage(image.id)}
                    aria-pressed={active}
                    className={`overflow-hidden border p-2 text-left transition ${
                      active
                        ? "border-[#d8bd78] bg-[#d8bd78]/10"
                        : "border-white/15 bg-[#0b2a20] hover:border-[#d8bd78]/55"
                    }`}
                  >

                    <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#0b2a20]">

                      <img
                        src={image.src}
                        alt={image.alt}
                        className={`h-full w-full ${
                          image.id === "artwork"
                            ? "object-contain p-2"
                            : "object-cover"
                        }`}
                      />

                    </div>

                    <p className="mt-3 text-xs font-semibold text-[#f4e7c4]">
                      {image.label}
                    </p>

                    <p className="mt-1 text-[10px] text-white/45">
                      {image.description}
                    </p>

                  </button>
                );
              })}

            </div>

            <p className="mt-3 text-[10px] leading-5 text-white/40">
              Visual interior merupakan ilustrasi penempatan karya.
              Tampilan aktual dapat berbeda sesuai ukuran, material,
              dan finishing yang dipilih.
            </p>

          </div>

          {/* PRODUCT INFORMATION */}
          <section>

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d8bd78]">
              Featured Artwork · InArtStudio
            </p>

            <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d8bd78]">
              Fine Art · Islamic Calligraphy
            </p>

            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#fffaf0] sm:text-5xl">
              Talbiyah
            </h1>

            {/* FULL TALBIYAH TRANSLITERATION */}
            <div className="mt-5 space-y-2 font-serif text-lg italic leading-relaxed text-[#e5c779] sm:text-xl">
              <p>Labbaika Allāhumma labbaik.</p>
              <p>Labbaika lā syarīka laka labbaik.</p>
              <p>Innal-ḥamda wan-ni‘mata laka wal-mulk.</p>
              <p>Lā syarīka lak.</p>
            </div>

            <div className="my-8 h-px bg-white/10" />

            <p className="text-sm leading-8 text-white/65">
              Sebuah karya yang mengangkat makna pemenuhan
              panggilan Allah. Kaligrafi bernuansa emas berpadu
              dengan suasana langit yang bercahaya, menghadirkan
              kesan spiritual dan penghayatan perjalanan ibadah.
            </p>

            {/* CONTEMPORARY GRAND GALLERY IDENTITY */}
            <div className="mt-8 border-y border-white/10 py-6">

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d8bd78]">
                Contemporary Grand Gallery
              </p>

              <p className="mt-3 font-serif text-xl italic text-[#f4e7c4]">
                A Presence Beyond the Ordinary.
              </p>

              <p className="mt-3 text-xs leading-7 text-white/50">
                Karya dengan karakter megah dan ekspresif.
                Sebuah pernyataan visual tentang penghayatan
                spiritual, disajikan dengan kemewahan yang
                berkelas dan abadi.
              </p>

            </div>

            {/* SIZE SELECTION */}
            <div className="mt-8">

              <div className="flex items-center gap-2 text-sm font-medium text-[#f4e7c4]">
                <Ruler size={17} className="text-[#d8bd78]" />
                Pilih ukuran karya
              </div>

              <p className="mt-3 text-xs leading-6 text-white/45">
                Pilih ukuran untuk melihat ringkasan spesifikasi
                pilihan Anda.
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
                          <Check size={12} />
                          Dipilih
                        </span>
                      )}

                    </button>
                  );
                })}

              </div>

              {/* SELECTED SIZE */}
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

            {/* PRODUCTION INFORMATION */}
            <div className="mt-7 flex items-start gap-3 text-xs leading-7 text-white/55">

              <ShieldCheck
                size={18}
                className="mt-0.5 shrink-0 text-[#d8bd78]"
              />

              <p>
                Harga, jenis kertas, finishing, opsi frame,
                dan estimasi produksi akan dikonfirmasi sebelum
                pemesanan. Ukuran di atas merupakan usulan awal
                yang masih perlu persetujuan spesifikasi produksi.
              </p>

            </div>

            {/* WHATSAPP */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-[#25D366] px-6 py-4 text-[10px] font-bold tracking-[0.16em] text-[#071b16] transition hover:bg-[#55df86]"
            >
              <MessageCircle size={17} />
              PESAN VIA WHATSAPP
            </a>

            {/* COPY INQUIRY */}
            <button
              type="button"
              onClick={copyInquiry}
              className="mt-4 inline-flex w-full items-center justify-center gap-3 bg-[#d8bd78] px-6 py-4 text-[10px] font-bold tracking-[0.16em] text-[#10251d] transition hover:bg-[#f1dfaa]"
            >

              {copied ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}

              {copied
                ? "DETAIL PILIHAN TERSALIN"
                : "SALIN DETAIL UNTUK KONSULTASI"}

            </button>

            <p className="mt-3 text-center text-[10px] leading-5 text-white/35">
              Salin ringkasan pilihan ukuran ini, lalu kirim
              melalui kanal konsultasi InArtStudio setelah
              kontak resmi tersedia.
            </p>

          </section>

        </div>
      </div>

      {/* INTERIOR STORY */}
      <section className="border-t border-white/10 bg-[#0b241b] py-16 md:py-20">

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd78]">
              Contemporary Grand Gallery
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
              A Grand Expression
              <br />
              of Spiritual Elegance
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/55">
              Talbiyah hadir dengan karakter visual yang kuat
              dan penuh ekspresi. Sebuah karya yang dirancang
              untuk menjadi pusat perhatian dan menghadirkan
              kehadiran spiritual yang istimewa di dalam ruang.
            </p>

          </div>

          <div className="mt-12 overflow-hidden border border-[#d8bd78]/20">

            <img
              src="/talbiyah-interior-mockup.webp"
              alt="Talbiyah displayed in a contemporary grand gallery living room"
              className="w-full object-cover"
            />

          </div>

          <p className="mt-4 text-center text-[10px] text-white/35">
            Interior visualization · InArtStudio Talbiyah
          </p>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#04130f] py-7 text-center">

        <p className="text-[10px] tracking-[0.14em] text-white/35">
          © {new Date().getFullYear()} InArtStudio. All rights reserved.
        </p>

      </footer>

    </main>
  );
}
