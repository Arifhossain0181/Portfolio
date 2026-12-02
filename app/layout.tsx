import type { Metadata } from 'next';
import { Playfair_Display, Lora, Fira_Code } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Arif Hossen - Software Engineer',
  description:
    'Portfolio of Arif Hossen, Software Engineer building scalable web applications with Next.js, TypeScript, Node.js, Express, and PostgreSQL.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${playfairDisplay.variable} ${lora.variable} ${firaCode.variable}`}
      >
        {children}
        {process.env.NODE_ENV === 'development' && (
          <Script id="dev-strip-extension-attrs" strategy="beforeInteractive">
            {`(() => {
  if (typeof window === 'undefined' || window.__bisCleanupInit) return;
  window.__bisCleanupInit = true;
  const attr = 'bis_skin_checked';
  const counts = new WeakMap();
  const strip = (el) => {
    if (!(el instanceof Element) || !el.hasAttribute(attr)) return;
    const count = counts.get(el) || 0;
    if (count >= 2) return;
    counts.set(el, count + 1);
    el.removeAttribute(attr);
  };
  document.querySelectorAll('[' + attr + ']').forEach(strip);
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes') strip(m.target);
    }
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [attr],
    subtree: true,
  });
  setTimeout(() => observer.disconnect(), 3000);
})();`}
          </Script>
        )}
      </body>
    </html>
  );
}
