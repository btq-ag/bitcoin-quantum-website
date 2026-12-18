import type { Metadata, Viewport } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { Analytics } from '@vercel/analytics/next';
import JsonLd from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, X_ACCOUNT_URL, socialMeta } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F1F2F4' },
    { media: '(prefers-color-scheme: dark)',  color: '#081019' },
  ],
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

// Site-wide default (home overrides with the same string). 164 chars:
// names the codebase, the NIST primitive, the supply cap and PoW. See the
// note in page.tsx on why it does not say "fork of Bitcoin".
const DESCRIPTION =
  'Bitcoin Quantum (BTQ) is a quantum-resistant blockchain built from ' +
  'Bitcoin Core, with NIST-standardized Dilithium signatures. 21M supply ' +
  'cap, SHA-256 proof-of-work.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Bitcoin Quantum',
    default: 'Bitcoin, secured for the quantum era.',
  },
  description: DESCRIPTION,
  keywords: [
    'Bitcoin Quantum', 'BTQ', 'quantum-resistant cryptocurrency',
    'post-quantum Bitcoin', 'CRYSTALS-Dilithium', 'ML-DSA', 'NIST FIPS 204',
    'quantum-safe blockchain', 'quantum computing Bitcoin', 'lattice cryptography',
  ],
  authors: [{ name: "Bitcoin Quantum" }],
  creator: "Bitcoin Quantum",
  publisher: "Bitcoin Quantum",
  formatDetection: { email: false, address: false, telephone: false },
  ...socialMeta({
    title: 'Bitcoin, secured for the quantum era.',
    description: DESCRIPTION,
    path: '/',
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${dmSans.variable} ${GeistMono.variable} antialiased`}
      >
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE_NAME,
            alternateName: 'BTQ',
            url: SITE_URL,
            logo: `${SITE_URL}/icon.png`,
            sameAs: [
              X_ACCOUNT_URL,
              'https://github.com/btq-ag/btq-core',
              'https://t.me/+bE6I4gqX4Vo1ODJh',
              'https://discord.com/invite/bBYD8rBtHm',
            ],
            description:
              "Bitcoin Quantum is a quantum-resistant cryptocurrency built on Bitcoin's proven architecture with NIST-standardized CRYSTALS-Dilithium signatures.",
          }}
        />
        {/* Advertises /llms.txt to agents that parse the head rather than
            robots.txt, which carries the same pointer. Written as JSX rather
            than via `alternates.types` because Next does not emit that field.
            React hoists the tag into <head>. */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        {/* No `potentialAction`/SearchAction here. The site has no search
            endpoint — /faq filters by category and ignores a `q` parameter —
            so declaring one would assert something untrue. Google also
            retired the sitelinks searchbox rich result, so it buys nothing.
            Add it back only alongside a real search route. */}
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: SITE_URL,
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
