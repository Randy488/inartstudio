"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#D4AF37] selection:text-black">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">

          {/* LOGO */}
          <a href="/" className="flex items-center gap-2 sm:gap-3 group">
            <img
              src="/logo.png"
              alt="InArtStudio Logo"
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full border border-[#D4AF37]/30 transition-all duration-300 group-hover:border-[#D4AF37] group-hover:scale-105"
            />
            <span className="text-base sm:text-xl font-serif tracking-[0.1em] sm:tracking-[0.2em] text-[#D4AF37] transition-colors duration-300 group-hover:text-white">
              INARTSTUDIO
            </span>
          </a>

          {/* MENU TENGAH (desktop) */}
          <div className="hidden md:flex gap-8 text-sm tracking-widest text-gray-400 font-medium">
            <a href="#koleksi" className="hover:text-[#D4AF37] transition-colors duration-300">KOLEKSI</a>
            <a href="#proses" className="hover:text-[#D4AF37] transition-colors duration-300">PROSES</a>
            <a href="#tentang" className="hover:text-[#D4AF37] transition-colors duration-300">TENTANG</a>
          </div>

          {/* TOMBOL KONSULTASI */}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 sm:px-6 sm:py-2.5 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] sm:text-xs tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 font-medium whitespace-nowrap"
          >
            KONSULTASI
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-[#0a0a0a] to-[#0a0a0a]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#D4AF37] text-xs sm:text-sm tracking-[0.3em] mb-4 sm:mb-6 uppercase font-medium">
              Fine Art Islamic Calligraphy
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 sm:mb-8 text-white px-2">
              Mengabadikan Cahaya <br />
              <span className="italic text-[#D4AF37]">Ilahi</span> dalam Emas
            </h1>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
              Karya seni digital presisi tinggi di atas kertas museum-grade Hahnemühle Baryta.
              Setiap goresan adalah meditasi, setiap cetakan adalah warisan abadi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              {/* TOMBOL LIHAT KOLEKSI — sekarang pakai <a> ke #koleksi */}
              <a
                href="#koleksi"
                className="group flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-[#D4AF37] text-black font-bold text-sm sm:text-base tracking-wide w-full sm:w-auto hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
              >
                LIHAT KOLEKSI
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#proses"
                className="flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 border border-white/20 text-white text-sm sm:text-base tracking-wide w-full sm:w-auto hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300"
              >
                LIHAT PROSES
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* SECTION KOLEKSI — dikembalikan dari versi lama */}
      <section id="koleksi" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#0a0a0a] relative z-10 scroll-mt-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-16">
            <p className="text-[#D4AF37] tracking-[0.3em] text-xs uppercase mb-3">Karya Unggulan</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white">Koleksi Terkini</h2>
          </div>

          <div className="flex justify-center">
            <div className="group relative w-full max-w-4xl aspect-video overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 shadow-2xl shadow-black/50">

              <img
                src="/karya1.png"
                alt="Innallaha ma'as sabirin"
                className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-4 sm:p-8 text-right">
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#D4AF37] mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  Kesabaran Bersama Allah
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm md:text-base italic mb-4 sm:mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  "Innallaha ma'as sabirin"
                </p>
                <button className="px-4 sm:px-6 py-2 border border-[#D4AF37] text-[#D4AF37] text-[10px] sm:text-xs tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  LIHAT DETAIL
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 text-center bg-[#050505] relative z-10">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
          © 2024 InArtStudio. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}
