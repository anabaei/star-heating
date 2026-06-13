import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Nav from './components/Nav';
import Icons from './components/Icons';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const sora = Sora({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Star Heating & Cooling | Burnaby's HVAC Experts",
  description: 'Fast, reliable heating & cooling across Burnaby, Vancouver, Surrey, Coquitlam and beyond — expert installs, repairs and maintenance, backed by 24/7 emergency support.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <Icons />
        <a href="tel:6043546122" className="emergency-float">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-phone" width="24" height="24" />
          </svg>
          Emergency: 604-354-6122
        </a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
