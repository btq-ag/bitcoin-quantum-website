'use client';

import { useState } from 'react';
import V2Nav from '@/components/v2/V2Nav';
import V2Footer from '@/components/v2/V2Footer';
import { v2FontClassName } from '@/components/v2/fonts';
import RevealMount from '@/components/v2/RevealMount';
import '@/components/v2/v2.css';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/seo';
import { RELEASED_GUIDES } from '../guides/_data/guides';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: 'general' | 'technical' | 'security' | 'trading';
  /** Slug of a guide in RELEASED_GUIDES that covers this answer in depth. */
  guide?: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    category: 'general',
    question: 'What is BTQ (Bitcoin Quantum)?',
    answer:
      "Bitcoin, rebuilt on cryptography that quantum computers cannot break. Same proof-of-work consensus, same 21-million-coin supply, same peer-to-peer architecture — with the signature algorithm replaced by NIST-standardized post-quantum primitives. Open-source, no central authority, no one owns it.",
  },
  {
    id: 2,
    guide: 'taproot-quantum-vulnerability',
    category: 'security',
    question: 'Why do we need quantum-resistant cryptocurrency?',
    answer:
      "Bitcoin's signatures use ECDSA, which Shor's algorithm can break on a sufficiently powerful quantum computer. Once that happens, every revealed public key on the chain becomes recoverable. Bitcoin Quantum closes that door before it opens by signing with NIST-standardized lattice cryptography.",
  },
  {
    id: 3,
    guide: 'signature-migration',
    category: 'technical',
    question: 'What cryptographic algorithms does BTQ use?',
    answer:
      "CRYSTALS-Dilithium (ML-DSA, NIST FIPS 204) replaces ECDSA for transaction signing. The protocol is designed with cryptographic agility, so additional NIST-standardized algorithms can be adopted as the post-quantum ecosystem matures.",
  },
  {
    id: 4,
    guide: 'block-size-tradeoffs',
    category: 'general',
    question: 'How is BTQ different from Bitcoin?',
    answer:
      "The signature scheme switches from ECDSA to CRYSTALS-Dilithium, and a few parameters are retuned to absorb the larger signatures: the block weight limit doubles (Bitcoin's ~4 MB cap becomes 8 MB), and blocks arrive every minute instead of every ten. The emission curve is preserved — same 21 million cap and ~4-year halving cadence, with the interval rescaled to match the faster blocks. Everything else — the UTXO model, the scripting system, SHA-256 proof-of-work — is exactly as Bitcoin defined it.",
  },
  {
    id: 5,
    category: 'trading',
    question: 'Where can I get BTQ?',
    answer:
      "Today: testnet only. Run a node, mine quantum-safe blocks, and earn testnet BTQ — the mining guide walks through every step. Mainnet launch will bring exchange listings; until then, the testnet is the way to participate.",
  },
  {
    id: 6,
    category: 'security',
    question: 'How secure is BTQ?',
    answer:
      "Bitcoin Core's security model, hardened with NIST FIPS 204 signatures. Spends are cryptographically secure against both classical and quantum attacks. To report a security issue, use the private \"Report a vulnerability\" form on the btq-core GitHub Security tab, or email bitcoinq@btq.com — please don't open a public GitHub issue for vulnerabilities.",
  },
  {
    id: 7,
    category: 'technical',
    question: 'Can I migrate from Bitcoin to BTQ?',
    answer:
      "No — Bitcoin Quantum is a separate chain with its own native coin. Moving value across requires exchanges or atomic swaps once those are available. The UTXO model and scripting system carry over directly, so developer tooling translates one-to-one.",
  },
  {
    id: 8,
    category: 'general',
    question: 'What is the maximum supply of BTQ?',
    answer:
      "21 million coins, and the same ~4-year halving cadence that makes Bitcoin sound money. The block interval is what differs: BTQ halves every 2,100,000 blocks rather than Bitcoin's 210,000, because BTQ blocks arrive every minute instead of every ten. Ten times the blocks, ten times the interval, identical emission curve.",
  },
  {
    id: 9,
    guide: 'mining-and-bootstrapping',
    category: 'technical',
    question: 'How does BTQ mining work?',
    answer:
      "Same SHA-256 proof-of-work as Bitcoin — existing ASIC miners work without modification. The reward structure and halving schedule are preserved. Three things differ: the target block time is 1 minute (not Bitcoin's 10), difficulty retargets every block rather than every 2,016, and the block size limit is 8 MB instead of Bitcoin's ~4 MB, sized for larger post-quantum signatures.",
  },
  {
    id: 10,
    category: 'security',
    question: 'When will quantum computers threaten current cryptocurrencies?',
    answer:
      "Consensus estimates put cryptographically-relevant quantum computers ten to twenty years out — possibly sooner. The migration to post-quantum cryptography needs to happen before that threshold. Bitcoin Quantum is that migration, available today.",
  },
  {
    id: 11,
    category: 'trading',
    question: 'What are the transaction fees?',
    answer:
      "Same fee market as Bitcoin: fees are paid per virtual byte, set by congestion, and won by whoever bids highest. Post-quantum signatures are much larger, so a Dilithium spend takes more block space than an ECDSA one. BTQ counts signature (witness) data at one-sixteenth weight, against Bitcoin's one-quarter, and doubles the block weight limit, which reduces what that extra size costs.",
  },
  {
    id: 12,
    category: 'general',
    question: 'Is BTQ open source?',
    answer:
      "Yes — MIT-licensed. Source, documentation, and the full development history live at github.com/btq-ag/btq-core. Review, fork, contribute, or run your own audit.",
  },
];

const categories = [
  { id: 'all', label: 'All', count: faqData.length },
  { id: 'general', label: 'General', count: faqData.filter((f) => f.category === 'general').length },
  { id: 'technical', label: 'Technical', count: faqData.filter((f) => f.category === 'technical').length },
  { id: 'security', label: 'Security', count: faqData.filter((f) => f.category === 'security').length },
  { id: 'trading', label: 'Trading', count: faqData.filter((f) => f.category === 'trading').length },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFAQs =
    activeCategory === 'all' ? faqData : faqData.filter((faq) => faq.category === activeCategory);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const faqBreadcrumbs = breadcrumbSchema([{ name: 'FAQ', path: '/faq' }]);

  return (
    <div className={v2FontClassName}>
      <div className="bqv2" data-theme="light" data-headline="grotesque">
        <RevealMount />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqBreadcrumbs) }}
        />

        <V2Nav />

        <main>
          {/* ===== HERO ===== */}
          <header className="section page-hero">
            <div className="lattice-corner" aria-hidden="true" />
            <div className="wrap">
              <span className="eyebrow reveal">Help center</span>
              <h1 className="display display-wide ml-display reveal d1">
                <span className="serif">Everything</span> you&apos;d ask about Bitcoin&nbsp;Quantum.
              </h1>
              <p className="lead lead-wide ml-lead reveal d2">
                A working knowledge base — cryptography, network parameters, security
                assumptions, and how BTQ relates to Bitcoin. Filter by topic or scan everything.
              </p>
            </div>
          </header>

          {/* ===== FILTER + Q&A ===== */}
          <section className="section section-flush-top">
            <div className="wrap">
              <div className="faq-filters reveal" role="tablist" aria-label="Filter questions">
                {categories.map((category) => {
                  const on = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActiveCategory(category.id)}
                      className={`faq-pill${on ? ' on' : ''}`}
                    >
                      {category.label}
                      <span className="pill-count">{category.count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="faq-list reveal">
                {filteredFAQs.map((faq) => {
                  const open = openItems.includes(faq.id);
                  const guide = faq.guide
                    ? RELEASED_GUIDES.find((g) => g.slug === faq.guide)
                    : undefined;
                  return (
                    <div key={faq.id} className={`faq-card${open ? ' open' : ''}`}>
                      {/* The question carries heading semantics as well as button
                          semantics: extractors that walk the outline (including AI
                          retrieval bots) get a real Q&A structure, not a flat list
                          of unlabelled controls. */}
                      <h2 className="faq-q-heading">
                        <button
                          type="button"
                          className="faq-q"
                          aria-expanded={open}
                          aria-controls={`faq-answer-${faq.id}`}
                          id={`faq-question-${faq.id}`}
                          onClick={() => toggleItem(faq.id)}
                        >
                          <span>{faq.question}</span>
                          <span className="faq-chev" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </span>
                        </button>
                      </h2>
                      <div
                        className="faq-a"
                        id={`faq-answer-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-question-${faq.id}`}
                        hidden={!open}
                      >
                        <p>{faq.answer}</p>
                        {guide && (
                          <p className="faq-guide">
                            In depth: <Link href={guide.href}>{guide.title} &rarr;</Link>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredFAQs.length === 0 && (
                <div className="faq-empty">No questions in this category yet.</div>
              )}
            </div>
          </section>

          {/* ===== STILL HAVE QUESTIONS CTA ===== */}
          <section className="cta section">
            <div className="wrap">
              <span className="eyebrow reveal">Still stuck?</span>
              <h2 className="h2 reveal d1">Ask the testnet community.</h2>
              <p className="lead reveal d2">
                Core contributors and other operators hang out on Discord and Telegram. For bugs or feature
                requests, file an issue on the BTQ-Core GitHub.
              </p>
              <div className="cta-row reveal d2">
                <a
                  href="https://discord.com/invite/bBYD8rBtHm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  Join Discord <span className="arrow">→</span>
                </a>
                <a
                  href="https://t.me/+bE6I4gqX4Vo1ODJh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Join Telegram
                </a>
                <Link href="/testnet" className="btn btn-ghost">
                  Explore the testnet
                </Link>
              </div>
            </div>
          </section>
        </main>

        <V2Footer />
      </div>
    </div>
  );
}
