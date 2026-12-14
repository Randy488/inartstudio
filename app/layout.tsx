import "./globals.css";

export const metadata = {
  title: 'InArtStudio',
  description: 'Fine Art Islamic Calligraphy',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* TAILWIND VIA CDN - LANGSUNG JALAN TANPA KONFIGURASI */}
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-[#0a0a0a] text-[#f5f5f5] font-sans antialiased">
        {children}
      </body>
    </html>
  )
}