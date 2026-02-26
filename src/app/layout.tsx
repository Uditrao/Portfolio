import type { Metadata } from 'next'
import '../styles/globals.css'
import NavBar from '@/components/nav/NavBar'
import Footer from '@/components/nav/Footer'
import LenisProvider from '@/components/providers/LenisProvider'
import CustomCursor from '@/components/ui/CustomCursor'

export const metadata: Metadata = {
  title: 'Udit Yadav — Frontend Developer',
  description:
    'Frontend developer building interfaces that think as fast as they look. Open to roles.',
  openGraph: {
    title: 'Udit Yadav — Frontend Developer',
    description: 'Frontend developer building high-performance, elegant UIs.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          No-FOUC theme script — runs synchronously before any paint.
          Reads localStorage → falls back to system pref → defaults to dark.
          Also adds/removes .no-transition so CSS transitions don't fire on load.
          This is one of the few legitimate uses of dangerouslySetInnerHTML.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var cl=document.documentElement.classList;cl.add('no-transition');var stored=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',stored||'dark');requestAnimationFrame(function(){cl.remove('no-transition');});}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <div className="noise-overlay" aria-hidden="true" />
        <LenisProvider>
          <CustomCursor />
          <NavBar />
          <main id="main">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
