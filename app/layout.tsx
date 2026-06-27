import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const space = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Visionary | Spatial Journal',
  description: 'Clarity in the age of spatial computing.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} dark`}>
      <body className="flex flex-col min-h-screen text-primary selection:bg-white/20 selection:text-white relative overflow-x-hidden bg-black" suppressHydrationWarning>
        <div className="fixed inset-0 z-[-2] bg-breathing pointer-events-none"></div>
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none opacity-40 mix-blend-screen transition-opacity duration-1000">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#1A1A1A]/30 blur-[150px]"></div>
        </div>
        
        <Navbar />
        <main className="flex-grow flex flex-col pt-20 relative z-10 w-full">
          {children}
        </main>
        <Footer />
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(16px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
          }
        }} />
      </body>
    </html>
  );
}
