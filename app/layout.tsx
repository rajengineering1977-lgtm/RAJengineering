import type { Metadata } from 'next';
import { Outfit, Public_Sans, JetBrains_Mono } from 'next/font/google';
import MapsQuotaGuard from '@/components/MapsQuotaGuard';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-public-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Raj Engineering — Industrial Ring Rolling Machines | Rajkot, India',
  description:
    'Raj Engineering manufactures heavy-duty horizontal ring rolling machines for plane and profile seamless forged rings, flanges, and bushes in Pipaliya, Rajkot, Gujarat, India.',
  openGraph: {
    title: 'Raj Engineering — Industrial Ring Rolling Machines',
    description:
      'Engineering Excellence, Reliable Solutions. Heavy-duty horizontal ring rolling machines (250 mm to 2000 mm capacity) built in Pipaliya, Rajkot, Gujarat.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raj Engineering — Industrial Ring Rolling Machines',
    description:
      'Engineering Excellence, Reliable Solutions. Heavy-duty horizontal ring rolling machines built in Pipaliya, Rajkot, Gujarat.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#060b14] text-slate-100 antialiased selection:bg-[#00d4aa]/25 selection:text-[#00d4aa]" suppressHydrationWarning>
        <MapsQuotaGuard />
        {children}
      </body>
    </html>
  );
}
