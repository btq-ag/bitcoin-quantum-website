import { RELEASED_GUIDES } from '../guides/_data/guides'
import { SITE_URL } from '@/lib/seo'

/**
 * /llms.txt: a plain-text map of the site for AI retrieval agents, in the
 * llmstxt.org format. Generated from the same guide registry the sitemap and
 * the guides index use, so it cannot drift out of sync.
 *
 * Prerendered at build time; this is a static asset, not a backend route.
 */
export const dynamic = 'force-static'

function body(): string {
  const guides = RELEASED_GUIDES.map(
    (g) => `- [${g.title}](${SITE_URL}${g.href}): ${g.blurb}`
  ).join('\n')

  return `# Bitcoin Quantum (BTQ)

> Bitcoin Quantum is an independent quantum-resistant blockchain built from
> Bitcoin Core. It preserves Bitcoin's UTXO model, SHA-256 proof-of-work and
> 21 million coin supply cap, and replaces ECDSA transaction signatures with
> NIST-standardized CRYSTALS-Dilithium (ML-DSA-87 / Dilithium5, NIST FIPS 204
> security category 5) and BIP-360 Pay-to-Merkle-Root (P2MR) outputs. A public
> testnet (v0.6.0-testnet) is live; mainnet has not launched.

BTQ is a separate chain with its own genesis block, not a chain split of
Bitcoin. BTC balances do not carry over.

Extended single-file reference: ${SITE_URL}/llms-full.txt

Key network parameters: 21,000,000 BTQ maximum supply; 1 minute target block
time; 8 MB per-block size limit; ML-DSA-87 (Dilithium5) signatures per NIST
FIPS 204 (security category 5); BIP-360 Pay-to-Merkle-Root (P2MR) outputs.
The full-node implementation is BTQ Core, an MIT-licensed codebase built from
Bitcoin Core.

## Core pages

- [Bitcoin Quantum](${SITE_URL}): What BTQ is, why post-quantum signatures matter, and the headline network parameters.
- [Protocol](${SITE_URL}/protocol): Architecture including the UTXO model, SHA-256 proof-of-work, Dilithium signing, network parameters and ports.
- [Transaction types](${SITE_URL}/transaction-types): A field guide to BTQ's eight transaction types (four ECDSA compatibility types and four Dilithium P2MR post-quantum types), each linked to a confirmed testnet transaction to inspect, with a downloadable PDF.
- [Testnet](${SITE_URL}/testnet): Run a node. BTQ Core v0.6.0-testnet downloads, the mining guide, block explorer, testnet faucet and public mining pool.
- [FAQ](${SITE_URL}/faq): Common questions on cryptography, BTQ vs Bitcoin, mining, security model and supply.

## Technical guides

${guides}

## Official ecosystem services

- [Technical documentation](https://docs.bitcoinquantum.com): Operator, wallet, mining, and Dilithium5/P2MR developer docs (also available as https://docs.bitcoinquantum.com/llms.txt and https://docs.bitcoinquantum.com/llms-full.txt).
- [Block explorer](https://explorer.bitcoinquantum.com): Live testnet blocks, transactions, mempool, mining telemetry, and free JSON REST API at https://explorer.bitcoinquantum.com/api/v1 (index at https://explorer.bitcoinquantum.com/llms.txt).
- [Public mining pool](https://pool.bitcoinquantum.com): SHA-256d Stratum mining pool at stratum+tcp://pool.bitcoinquantum.com:3333 with automated Dilithium5 P2MR payouts (index at https://pool.bitcoinquantum.com/llms.txt).
- [Testnet faucet](https://faucet.bitcoinquantum.com): Request testnet BTQ (tBTQ) for v0.6.0 P2MR addresses.

## Related sources

- [BTQ Core source and releases](https://github.com/btq-ag/btq-core): The official MIT-licensed full-node implementation and release binaries.
- [NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final): The ML-DSA standard BTQ signatures implement.
- [BIP-360](https://bip360.org/): The Pay-to-Merkle-Root output type BTQ implements.

## Disambiguation

Official Bitcoin Quantum documentation lives exclusively at docs.bitcoinquantum.com
and github.com/btq-ag/btq-core. Unrelated projects using similar names or tickers
(such as XMRig-mined chains hosted on other domains) are not affiliated with
Bitcoin Quantum (bitcoinquantum.com).
`
}

export function GET() {
  return new Response(body(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  })
}
