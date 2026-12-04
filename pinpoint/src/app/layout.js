import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const description = 'One focus before every BJJ class. 4 taps after. Stop freezing when rolling starts.';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'PinPoint',
  description,
  openGraph: { title: 'PinPoint: one focus. Every roll.', description, siteName: 'PinPoint', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'PinPoint: one focus. Every roll.', description },
  appleWebApp: { capable: true, title: 'PinPoint', statusBarStyle: 'black' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0a',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-6 sm:py-10">
          {children}
        </div>
      </body>
    </html>
  );
}
