"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* NAVBAR - Responsive Mobile */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          
          {/* LOGO SECTION */}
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

          {/* MENU NAVIGASI - TENGAH (Hidden di Mobile) */}
          <div className="hidden md:flex gap-8 text-sm tracking-widest text-gray-400 font-medium">
            <a href="#koleksi" className="hover:text-[#D4AF37] transition-colors duration-300">KOLEKSI</a>
            <a href="#proses" className="hover:text-[#D4AF37] transition-colors duration-300">PROSES</a>
            <a href="#tentang" className="hover:text-[#D4AF37] transition-colors duration-300">TENTANG</a>
          </div>

          {/* TOMBOL KONSULTASI - KANAN */}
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

      {/* HERO SECTION - Responsive Typography */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Gradient Effect */}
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
            
            {/* JUDUL UTAMA - Ukuran Responsif */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 sm:mb-8 text-white px-2">
              Mengabadikan Cahaya <br />
              <span className="italic text-[#D4AF37]">Ilahi</span> dalam Emas
            </h1>
            
            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
              Karya seni digital presisi tinggi di atas kertas museum-grade Hahnemühle Baryta. 
              Setiap goresan adalah meditasi, setiap cetakan adalah warisan abadi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              {/* TOMBOL LIHAT KOLEKSI - Full Width di HP */}
              <button className="group flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-[#D4AF37] text-black font-bold text-sm sm:text-base tracking-wide w-full sm:w-auto hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                LIHAT KOLEKSI
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 border border-white/20 text-white text-sm sm:text-base tracking-wide w-full sm:w-auto hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300">
                LIHAT PROSES
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* FOOTER SIMPLE */}
      <footer className="py-8 border-t border-white/5 text-center bg-[#050505] relative z-10">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
          © 2024 InArtStudio. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
