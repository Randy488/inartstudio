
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
  { id: "small", name: "Small", dimension: "29,7 × 16,7 cm" },
  { id: "medium", name: "Medium", dimension: "42 × 23,6 cm" },
  { id: "premium", name: "Premium", dimension: "60 × 33,75 cm" },
  { id: "collector", name: "Collector", dimension: "140 × 78,8 cm" },
];

const whatsappNumber = "62895634978037";

const images = [
  {
    id: "artwork",
    label: "Original Artwork",
    description: "Tampilan karya asli",
    src: "/hasbunallah-web.webp",
    alt: "Original Hasbunallah artwork by InArtStudio",
  },
  {
    id: "interior",
    label: "Interior Display",
    description: "Inspirasi penempatan di rumah",
    src: "/hasbunallah-interior-mockup.png",
    alt: "Hasbunallah displayed in a luxury living room",
  },
];

export default function HasbunallahPage() {
  const [selectedSize, setSelectedSize] = useState("medium");
  const [activeImage, setActiveImage] = useState("artwork");
  const [copied, setCopied] = useState(false);

  const selected = sizes.find((size) => size.id === selectedSize);

  const currentImage =
    images.find((image) => image.id === activeImage) ?? images[0];

  const inquiryMessage = `Assalamu'alaikum InArtStudio,

Saya tertarik dengan artwork Hasbunallah.

Ukuran pilihan: ${selected?.name}
Dimensi: ${selected?.dimension}

Mohon informasi mengenai:
- Harga
- Material
- Finishing dan frame
- Estimasi produksi

Terima kasih.`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    inquiryMessage
  )}`;

  async function copyInquiry() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(inquiryMessage);
        } catch {
          const textArea = document.createElement("textarea");
          textArea.value = inquiryMessage;
          textArea.style.position = "fixed";
          textArea.style.left = "-9999px";
          textArea.style.top = "0";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();

          const successful = document.execCommand("copy");
          document.body.removeChild(textArea);

          if (!successful) {
            throw new Error("Copy failed");
          }
        }
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = inquiryMessage;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        const successful = document.execCommand("copy");
        document.body.removeChild(textArea);

        if (!successful) {
          throw new Error("Copy failed");
        }
      }

      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error("Copy inquiry failed:", error);
      alert("Detail belum berhasil disalin. Silakan coba kembali.");
    }
  }

  return (
    <main className="min-h-screen bg-[#061e17] text-[#f5edda]">

      {/* HEADER */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="InArtStudio"
              className="h-11 w-11 rounded-full object-contain"
            />
            <span className="font-serif text-xl tracking-[0.18em] text-[#d8bd78]">
              INARTSTUDIO
            </span>
          </Link>

          <Link
            href="/"
            className="text-xs text-white/60 transition hover:text-[#d8bd78]"
          >
            Kembali ke koleksi
          </Link>
        </div>
      </header>

      {/* PRODUCT CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs text-white/50 hover:text-[#d8bd78]"
        >
          <ArrowLeft size={15} />
          Semua koleksi
        </Link>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* IMAGE GALLERY */}
          <div>
            <div className="overflow-hidden border border-[#d8bd78]/40 bg-[#0a2a20]">
              {currentImage.id === "artwork" ? (
                <div className="flex min-h-[300px] items-center justify-center p-3 md:min-h-[520px] md:p-8">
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

            {/* THUMBNAILS */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {images.map((image) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setActiveImage(image.id)}
                  aria-pressed={activeImage === image.id}
                  className={`border p-2 text-left transition ${
                    activeImage === image.id
                      ? "border-[#d8bd78] bg-[#173629]"
                      : "border-white/15 bg-[#0a2a20] hover:border-[#d8bd78]/60"
                  }`}
                >
                  <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#0a2a20]">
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

                  <p className="mt-3 text-xs font-semibold text-[#f5edda]">
                    {image.label}
                  </p>
                  <p className="mt-1 text-[10px] text-white/45">
                    {image.description}
                  </p>
                </button>
              ))}
            </div>

            <p className="mt-3 text-[10px] leading-5 text-white/40">
              Visual interior merupakan ilustrasi penempatan karya.
              Tampilan aktual dapat berbeda sesuai ukuran, material,
              dan finishing yang dipilih.
            </p>
          </div>

          {/* PRODUCT DETAILS */}
          <div className="flex flex-col">

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd78]">
              Featured Artwork · InArtStudio
            </p>

            <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd78]">
              Fine Art · Islamic Calligraphy
            </p>

            <h1 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Hasbunallah
            </h1>

            <div className="mt-5 space-y-1">
              <p className="font-serif text-lg italic leading-8 text-[#d8bd78] md:text-xl">
                Hasbunallah wa ni'mal wakil.
              </p>
              <p className="font-serif text-lg italic leading-8 text-[#d8bd78] md:text-xl">
                Ni'mal maula wa ni'man nashir.
              </p>
            </div>

            <div className="my-8 h-px bg-white/10" />

            <p className="text-sm leading-8 text-white/65">
              Sebuah karya yang mengangkat makna tawakal dan
              keyakinan bahwa Allah adalah sebaik-baik tempat
              berserah diri, Pelindung, dan Penolong.
            </p>

            <p className="mt-4 text-sm leading-8 text-white/65">
              Kaligrafi emas berpadu dengan suasana langit yang
              lembut dan cahaya matahari, menghadirkan pengingat
              tentang ketenangan dan kekuatan dalam berserah diri.
            </p>

            {/* SIZE SELECTION */}
            <div className="my-8 border-t border-white/10 pt-8">

              <div className="flex items-center gap-2">
                <Ruler size={17} className="text-[#d8bd78]" />
                <h2 className="text-sm font-semibold">
                  Pilih ukuran karya
                </h2>
              </div>

              <p className="mt-3 text-xs leading-6 text-white/45">
                Pilih ukuran untuk melihat ringkasan spesifikasi
                pilihan Anda.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size.id)}
                    aria-pressed={selectedSize === size.id}
                    className={`border p-4 text-left transition md:p-5 ${
                      selectedSize === size.id
                        ? "border-[#d8bd78] bg-[#18362a]"
                        : "border-white/15 bg-transparent hover:border-[#d8bd78]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg">
                        {size.name}
                      </span>
                      {selectedSize === size.id && (
                        <Check size={16} className="text-[#d8bd78]" />
                      )}
                    </div>

                    <p className="mt-2 text-xs text-white/60">
                      {size.dimension}
                    </p>

                    {selectedSize === size.id && (
                      <p className="mt-3 text-[10px] text-[#d8bd78]">
                        ✓ Dipilih
                      </p>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-6 bg-[#0c3023] p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8bd78]">
                  Pilihan Anda
                </p>

                <h3 className="mt-3 font-serif text-2xl">
                  {selected?.name}
                </h3>

                <p className="mt-2 text-sm text-white/65">
                  {selected?.dimension}
                </p>

                <p className="mt-4 text-xs leading-6 text-white/45">
                  Ukuran seimbang untuk penempatan artwork
                  di ruang rumah.
                </p>
              </div>
            </div>

            {/* PRODUCTION INFORMATION */}
            <div className="flex gap-4 border-t border-white/10 py-8">
              <ShieldCheck
                size={21}
                className="mt-1 shrink-0 text-[#d8bd78]"
              />

              <p className="text-xs leading-7 text-white/55">
                Harga, jenis kertas, finishing, opsi frame, dan
                estimasi produksi akan dikonfirmasi sebelum
                pemesanan. Ukuran di atas merupakan usulan awal
                yang masih perlu persetujuan spesifikasi produksi.
              </p>
            </div>

            {/* WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#20c967] px-6 py-5 text-xs font-bold tracking-[0.15em] text-[#06251a] transition hover:bg-[#42dc82]"
            >
              <MessageCircle size={18} />
              PESAN VIA WHATSAPP
            </a>

            {/* COPY INQUIRY */}
            <button
              type="button"
              onClick={copyInquiry}
              className="mt-4 flex items-center justify-center gap-3 bg-[#d8bd78] px-6 py-5 text-xs font-bold tracking-[0.12em] text-[#173126] transition hover:bg-[#ead49b]"
            >
              {copied ? (
                <>
                  <Check size={17} />
                  BERHASIL DISALIN
                </>
              ) : (
                <>
                  <Copy size={17} />
                  SALIN DETAIL UNTUK KONSULTASI
                </>
              )}
            </button>

            <p className="mt-4 text-center text-[10px] leading-6 text-white/35">
              Salin ringkasan pilihan ukuran ini, lalu kirim
              melalui kanal konsultasi InArtStudio.
            </p>

          </div>
        </div>
      </section>

      {/* INTERIOR STORY */}
      <section className="border-t border-white/10 bg-[#0b241b] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd78]">
              Calm & Trust
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
              A Meaningful Presence
              <br />
              in Your Living Space
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/55">
              Bukan sekadar hiasan dinding. Hasbunallah hadir
              sebagai pengingat tentang ketenangan, keyakinan,
              dan kepercayaan kepada Allah dalam kehidupan sehari-hari.
            </p>
          </div>

          <div className="mt-12 overflow-hidden border border-[#d8bd78]/20">
            <img
              src="/hasbunallah-interior-mockup.png"
              alt="Hasbunallah displayed in a calm luxury living room"
              className="w-full object-cover"
            />
          </div>

          <p className="mt-4 text-center text-[10px] text-white/35">
            Interior visualization · InArtStudio Hasbunallah
          </p>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center md:flex-row md:px-8">
          <p className="font-serif text-sm tracking-[0.2em] text-[#d8bd78]">
            INARTSTUDIO
          </p>

          <p className="text-[10px] tracking-wide text-white/35">
            © {new Date().getFullYear()} InArtStudio. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-xs text-white/50 transition hover:text-[#d8bd78]"
          >
            Kembali ke halaman utama
          </Link>
        </div>
      </footer>

    </main>
  );
}
