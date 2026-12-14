export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* LOGO SECTION - KIRI ATAS */}
          <a href="/" className="flex items-center gap-3 group">
            <img 
              src="/logo.png" 
              alt="InArtStudio Logo" 
              className="h-10 w-10 rounded-full border border-[#D4AF37]/30 transition-all duration-300 group-hover:border-[#D4AF37] group-hover:scale-105"
            />
            <span className="text-xl font-serif tracking-[0.2em] text-[#D4AF37] transition-colors duration-300 group-hover:text-white">
              INARTSTUDIO
            </span>
          </a>

          {/* MENU NAVIGASI - TENGAH */}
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
            className="px-6 py-2.5 border border-[#D4AF37]/50 text-[#D4AF37] text-xs tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 font-medium"
          >
            KONSULTASI
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Gradient Halus */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-[#0a0a0a] to-[#0a0a0a] z-0" />
        
        {/* Konten Utama */}
        <div className="relative z-10 text-center max-w-4xl px-6 animate-fade-in-up">
          <p className="text-[#D4AF37] tracking-[0.3em] text-xs md:text-sm mb-6 uppercase font-medium">
            Fine Art Islamic Calligraphy
          </p>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8 text-white">
            Mengabadikan Cahaya <br />
            <span className="italic text-[#D4AF37]">Ilahi</span> dalam Emas
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Karya seni digital presisi tinggi di atas kertas museum-grade Hahnemühle Baryta. 
            Setiap goresan adalah meditasi, setiap cetakan adalah warisan abadi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <button className="group flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-black font-bold tracking-wide hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              LIHAT KOLEKSI
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
            
            <button className="px-8 py-4 border border-white/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300 tracking-wide">
              LIHAT PROSES
            </button>
          </div>
        </div>
      </section>

      {/* SECTION KOLEKSI - FIXED LANDSCAPE */}
      <section id="koleksi" className="py-24 px-6 bg-[#0a0a0a] relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Judul Section */}
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] tracking-[0.3em] text-xs uppercase mb-3">Karya Unggulan</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white">Koleksi Terkini</h2>
          </div>

          {/* Grid Karya - Menggunakan aspect-video (16:9) agar tidak terpotong */}
          <div className="flex justify-center">
            <div className="group relative w-full max-w-4xl aspect-video overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 shadow-2xl shadow-black/50">
              
              {/* Gambar Karya */}
              <img 
                src="/karya1.png" 
                alt="Innallaha ma'as sabirin" 
                className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              
              {/* Overlay Info (Gradient dari bawah agar teks tidak menutupi kaligrafi) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-8 text-right">
                <h3 className="font-serif text-2xl md:text-3xl text-[#D4AF37] mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Kesabaran Bersama Allah</h3>
                <p className="text-gray-300 text-sm md:text-base italic mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">"Innallaha ma'as sabirin"</p>
                <button className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] text-xs tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  LIHAT DETAIL
                </button>
              </div>

            </div>
          </div>

        </div>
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
