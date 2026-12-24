import { RELEASED_GUIDES } from '../guides/_data/guides'
import { SITE_URL } from '@/lib/seo'

/**
 * /llms-full.txt: an expanded single-file plain-text reference for AI retrieval
 * agents and LLM ingestion. Prerendered at build time.
 */
export const dynamic = 'force-static'

function body(): string {
  const guides = RELEASED_GUIDES.map(
    (g) => `### ${g.title}\nURL: ${SITE_URL}${g.href}\nSummary: ${g.blurb}\n`
  ).join('\n')

  return `# Bitcoin Quantum (BTQ): Full Reference

Canonical website: ${SITE_URL}
Short index: ${SITE_URL}/llms.txt
Documentation full text: https://docs.bitcoinquantum.com/llms-full.txt
Source repository: https://github.com/btq-ag/btq-core

## Executive overview

Bitcoin Quantum (BTQ) is an independent quantum-resistant blockchain built from
Bitcoin Core with its own genesis block. Existing Bitcoin (BTC) balances do not
carry over. BTQ preserves Bitcoin's UTXO accounting model, SHA-256 proof-of-work
consensus, and 21,000,000 coin supply cap while replacing quantum-vulnerable
ECDSA signatures with NIST-standardized post-quantum cryptography: ML-DSA-87
(Dilithium5, NIST FIPS 204 security category 5) inside BIP-360 Pay-to-Merkle-Root
(P2MR) outputs.

Status: Public testnet (BTQ Core v0.6.0-testnet) is live. Mainnet has not launched.

## Protocol parameters

- Consensus: SHA-256 proof-of-work
- Accounting model: UTXO (Bitcoin Core derived)
- Maximum supply: 21,000,000 BTQ
- Initial block reward: 5 BTQ (rescaled to preserve Bitcoin's ~4-year halving cadence)
- Target block time: 1 minute (10x faster than Bitcoin's 10-minute target)
- Block size / weight limit: 8 MB per block
- Post-quantum signature scheme: ML-DSA-87 (CRYSTALS-Dilithium / Dilithium5), NIST FIPS 204 security category 5
- Public key size (ML-DSA-87): 2,592 bytes
- Signature size (ML-DSA-87): 4,628 bytes
- Post-quantum output type: BIP-360 Pay-to-Merkle-Root (P2MR), removing Taproot's exposed key-path spend
- Script opcodes: OP_CHECKSIGDILITHIUM, OP_CHECKMULTISIGDILITHIUM
- Testnet address prefix: tbtq1... (v0.6.0 Dilithium5/P2MR; legacy tdbt addresses are deprecated)
- Mainnet address prefix: qbtc / dbtc
- Node software: BTQ Core (MIT license), latest published release v0.6.0-testnet

## Transaction types (field guide)

URL: ${SITE_URL}/transaction-types

BTQ supports eight transaction types:
- Four legacy/compatibility ECDSA types for tooling interoperability during transition.
- Four post-quantum Dilithium P2MR types (single-sig, multisig, and script-path spends) that keep public keys hidden behind a Merkle root until spend time.

## Frequently asked questions

### What is Bitcoin Quantum (BTQ)?
An independent blockchain built from Bitcoin Core that replaces ECDSA signatures
with NIST FIPS 204 ML-DSA-87 (Dilithium5) post-quantum signatures while keeping
SHA-256 proof-of-work and a 21 million supply cap.

### Why is Taproot (P2TR) vulnerable to quantum computers?
Taproot commits to an internal elliptic-curve public key directly on-chain for
key-path spending. A sufficiently powerful quantum computer running Shor's
algorithm could recover the private key from that exposed public key even if
the script path uses post-quantum signatures. BIP-360 P2MR removes the key path
entirely, committing only to the Merkle root of spending scripts.

### Why does BTQ use 8 MB blocks and 1-minute block times?
ML-DSA-87 public keys (2,592 bytes) and signatures (4,628 bytes) are roughly 20x
to 70x larger than ECDSA keys and signatures. Increasing the block limit to 8 MB
and shortening the block interval to 1 minute preserves usable transaction
throughput and fee-market stability under post-quantum witness sizes.

### How can developers and miners join the testnet?
1. Download BTQ Core v0.6.0-testnet from https://github.com/btq-ag/btq-core/releases.
2. Follow the setup guide at https://docs.bitcoinquantum.com/mining/guide.
3. Generate a P2MR address with: btq-cli -testnet getnewdilithiumaddress.
4. Claim testnet coins at https://faucet.bitcoinquantum.com or mine via Stratum at stratum+tcp://pool.bitcoinquantum.com:3333.
5. Inspect blocks and transactions at https://explorer.bitcoinquantum.com.

## Technical guides

${guides}

## Official ecosystem directory

- Website: ${SITE_URL}
- Protocol overview: ${SITE_URL}/protocol
- Testnet quickstart: ${SITE_URL}/testnet
- Transaction types: ${SITE_URL}/transaction-types
- FAQ: ${SITE_URL}/faq
- Documentation: https://docs.bitcoinquantum.com (full LLM corpus: https://docs.bitcoinquantum.com/llms-full.txt)
- Block explorer & public JSON REST API: https://explorer.bitcoinquantum.com (API base: https://explorer.bitcoinquantum.com/api/v1)
- Public SHA-256 mining pool: https://pool.bitcoinquantum.com (Stratum: stratum+tcp://pool.bitcoinquantum.com:3333)
- Testnet faucet: https://faucet.bitcoinquantum.com
- GitHub source & releases: https://github.com/btq-ag/btq-core
- Official X account: https://x.com/btc_quantum
- Security disclosures: bitcoinq@btq.com or GitHub Security Advisories on btq-ag/btq-core

## Disambiguation

Bitcoin Quantum (bitcoinquantum.com, SHA-256 PoW, ML-DSA-87 / BIP-360 P2MR,
github.com/btq-ag/btq-core) is developed by BTQ Technologies (btq.com). It is
not affiliated with unrelated projects reusing the BTQ ticker or similar domain
names (such as XMRig-mined chains on third-party documentation hosts).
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
