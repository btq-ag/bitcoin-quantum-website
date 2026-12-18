import type { Metadata } from 'next';
import GuideLayout from '../../_components/GuideLayout';
import { socialMeta } from '@/lib/seo';

const TABLE_OF_CONTENTS = [
  { id: 'the-40x-problem', title: 'The 40x Problem' },
  { id: 'block-capacity', title: 'Block Capacity Impact' },
  { id: 'witness-discount', title: 'The Witness Discount Question' },
  { id: 'chain-growth', title: 'Chain Growth and Node Viability' },
  { id: 'emission-schedule', title: 'Emission Schedule and Block Timing' },
  { id: 'no-free-lunch', title: 'No Free Lunch' },
  { id: 'references', title: 'References' },
];

const DESC =
  'Dilithium5 signatures are 64x larger than ECDSA. That cascades through block sizes, ' +
  'witness economics, emission schedules, and chain growth. A technical analysis of the tradeoffs.';

export const metadata: Metadata = {
  title: 'The 40x Problem: Why Quantum-Resistant Transactions Need Bigger Blocks',
  description: DESC,
  keywords: [
    'Bitcoin block size',
    'quantum-resistant transactions',
    'Dilithium signature size',
    'witness discount',
    'SegWit block weight',
    'blockchain growth',
    'post-quantum Bitcoin',
  ],
  alternates: { canonical: '/guides/quantum-secure-bitcoin/block-size-tradeoffs' },
  ...socialMeta({
    title: 'The 40x Problem',
    description: 'Why quantum-resistant transactions need bigger blocks, and what that costs.',
    path: '/guides/quantum-secure-bitcoin/block-size-tradeoffs',
    type: 'article',
    twitterDescription: 'Why quantum-resistant transactions need bigger blocks.',
  }),
};

interface Reference {
  id: string;
  cite: React.ReactNode;
}

const REPO = 'https://github.com/btq-ag/btq-core/blob/v0.6.0-testnet';

const REFERENCES: Reference[] = [
  {
    id: 'ref-1',
    cite: (
      <>
        BTQ-Core consensus parameters (v0.6.0-testnet): block size, weight, sigops, and witness scale
        in{' '}
        <a href={`${REPO}/src/consensus/consensus.h`} target="_blank" rel="noopener noreferrer">
          consensus.h
        </a>
        , script limits in{' '}
        <a href={`${REPO}/src/script/script.h`} target="_blank" rel="noopener noreferrer">
          script.h
        </a>
        , and the halving interval, block spacing, and 5 BTQ subsidy in{' '}
        <a href={`${REPO}/src/kernel/chainparams.cpp`} target="_blank" rel="noopener noreferrer">
          chainparams.cpp
        </a>
        .
      </>
    ),
  },
  {
    id: 'ref-2',
    cite: (
      <>
        Open Quantum Safe.{' '}
        <em>Post-quantum signature sizes</em> (ML-DSA-87 4,627 bytes; FALCON ~666; SPHINCS+ 7,856 to 49,856).{' '}
        <a href="https://openquantumsafe.org/liboqs/algorithms/" target="_blank" rel="noopener noreferrer">
          openquantumsafe.org
        </a>
      </>
    ),
  },
  {
    id: 'ref-3',
    cite: (
      <>
        Lombrozo, Lau &amp; Wuille.{' '}
        <em>BIP 141: Segregated Witness</em> (the weight formula and witness discount).{' '}
        <a href="https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki" target="_blank" rel="noopener noreferrer">
          bitcoin/bips/bip-0141
        </a>
      </>
    ),
  },
  {
    id: 'ref-4',
    cite: (
      <>
        Beast, Heilman &amp; Foster.{' '}
        <em>BIP-360: Pay-to-Merkle-Root (P2MR)</em>, originally drafted as P2QRH.{' '}
        <a href="https://bip360.org/" target="_blank" rel="noopener noreferrer">
          bip360.org
        </a>
      </>
    ),
  },
  {
    id: 'ref-5',
    cite: (
      <>
        <em>Note — weight vs. serialized size.</em> BTQ&rsquo;s only consensus limit on block size is
        weight: <code>CheckBlock</code> enforces{' '}
        <code>GetBlockWeight() &le; MAX_BLOCK_WEIGHT</code> (8,000,000), while{' '}
        <code>MAX_BLOCK_SERIALIZED_SIZE</code> (8 MB) bounds only P2P messages and the block-assembly
        target, not block validity (
        <a href={`${REPO}/src/consensus/validation.h`} target="_blank" rel="noopener noreferrer">
          validation.h
        </a>
        ,{' '}
        <a href={`${REPO}/src/consensus/consensus.h`} target="_blank" rel="noopener noreferrer">
          consensus.h
        </a>
        ). Because weight = 15 &times; (non-witness size) + (total size), weight reaches its cap before
        serialized size does for any transaction that carries non-witness data, so weight &mdash; not the
        8 MB figure &mdash; is the binding constraint. A weight-full block of ordinary two-input
        Dilithium5 P2MR payments holds about 460 transactions (about 7.7 theoretical TPS at 1-minute blocks) and is ~6.8 MB on disk (~9.7 GB/day); the 8 MB block
        and ~11.5 GB/day figures are the asymptotic ceiling, approached only by witness-dominated blocks
        where non-witness data is negligible. The Bitcoin and BTQ columns above are stated as this
        serialized ceiling and computed the same way, so the comparison is like-for-like. The per-block
        transaction counts elsewhere in this guide are likewise size-based; the weight-bound counts are
        somewhat lower.
      </>
    ),
  },
];

function Cite({ n }: { n: number }) {
  return (
    <sup className="cite">
      <a href={`#ref-${n}`}>{n}</a>
    </sup>
  );
}

const CHAIN_GROWTH = [
  { metric: 'Chain growth / day — full blocks (ceiling)', btc: '~576 MB', btq: '~11.5 GB' },
  { metric: 'Chain growth / year — full blocks (ceiling)', btc: '~210 GB', btq: '~4.2 TB' },
  { metric: 'Chain growth / year — realistic (~50% full)', btc: '~90–100 GB', btq: '~1 TB' },
  { metric: 'UTXO-set growth / year — normal traffic', btc: '~1–2 GB', btq: '~3 GB' },
];

export default function BlockSizeTradeoffsGuide() {
  return (
    <GuideLayout
      title="The 40x Problem"
      description="Why quantum-resistant transactions need bigger blocks, and how every parameter change cascades through emission schedules, witness economics, chain growth, and node viability."
      tableOfContents={TABLE_OF_CONTENTS}
      slug="/guides/quantum-secure-bitcoin/block-size-tradeoffs"
      keywords={[
        'Bitcoin block size',
        'quantum-resistant transactions',
        'Dilithium signature size',
        'witness discount',
        'SegWit block weight',
        'blockchain growth',
        'post-quantum Bitcoin',
      ]}
    >
      <section id="the-40x-problem">
        <h2>The 40x Problem</h2>
        <p>
          A typical Bitcoin transaction with two inputs and two outputs (the shape most planning
          models use as the reference) is roughly 372 bytes. The same transaction signed with
          Dilithium5 (ML-DSA-87) inside P2MR is approximately 14,646 bytes, roughly 39 times (nearly
          40x) larger. This single ratio drives nearly every protocol-level change required to build a
          quantum-resistant Bitcoin.
        </p>
        <p>
          The size increase comes from the witness data. Each input carries its own Dilithium5 P2MR
          witness stack: a 4,628-byte signature element (4,627 bytes plus one byte for the sighash
          type), a 2,596-byte leaf script carrying the 2,592-byte public key, a 1-byte depth-0 control
          block, and 8 bytes of framing &mdash; 7,233 bytes per input. Compare that to ECDSA&rsquo;s
          ~72-byte signature and 33-byte compressed public key. The transaction header, input
          outpoints, and output scripts stay roughly the same size. The authentication data is what
          explodes.
        </p>
        <p>
          This is not a flaw in Dilithium. It is the cost of quantum resistance. Every post-quantum
          signature scheme produces larger signatures than ECDSA: FALCON signatures are ~666 bytes,
          ML-DSA-87 (Dilithium5) signatures are 4,627 bytes, and SPHINCS+ signatures range from 7,856 to
          49,856 bytes.<Cite n={2} /> No known post-quantum scheme matches ECDSA&rsquo;s compactness. The
          question is not whether transactions get larger, but how to absorb the increase.
        </p>
      </section>

      <section id="block-capacity">
        <h2>Block Capacity Impact</h2>
        <p>
          Bitcoin limits blocks to 4,000,000 weight units (4 MW), not to a byte count. Because of the
          SegWit witness discount, a block&rsquo;s serialized size depends on its mix of transactions, so
          dividing 4 MB by a transaction&rsquo;s size does not give a per-block transaction count.
        </p>
        <p>
          The 39x size ratio still sets the problem. Each 14,646-byte Dilithium5 payment takes far more
          block space than a 372-byte ECDSA payment, so a chain that carries them needs a larger block
          budget to keep a useful payment rate.
        </p>
        <p>
          The BTQ project raised <code>MAX_BLOCK_SERIALIZED_SIZE</code> to 8 MB and{' '}
          <code>MAX_BLOCK_WEIGHT</code> to 8,000,000 weight units. The binding consensus limit is block
          weight, not serialized size.<Cite n={5} /> In the two-input, two-output, single-key P2MR model,
          each payment weighs 17,316 WU. The 8 million WU consensus ceiling allows about 460 of them per
          block (about 7.7 theoretical TPS at a 60-second target); single-input P2MR spends fit about 915
          per block, or about 15.3 TPS. The default miner template caps blocks at 7.6 million WU and
          reserves 4,000 WU, which allows about 438 two-input payments (about 7.3 TPS). These are capacity
          estimates for this transaction shape, not measured throughput. (Dividing the 8 MB size cap by the
          14,646-byte transaction size suggests ~546, but a block of that many would exceed the 8 MW
          weight limit.) The sigops rules were also adapted for Dilithium: since{' '}
          <code>v0.4.0-testnet</code>, Dilithium checksig opcodes cost 50 sigops against ECDSA&rsquo;s 1,
          and P2MR leaves enforce a per-input validation-weight
          budget (2,829 per Dilithium5 check under the mainnet <code>dilithium_limits</code> deployment,
          which also doubles the block sigops cap from 80,000 to 160,000; <code>v0.6.0-testnet</code>{' '}
          retains the 80,000 cap).<Cite n={1} />
        </p>
        <p>
          Other protocol limits needed adjustment too: <code>MAX_SCRIPT_ELEMENT_SIZE</code> rose from 520
          bytes to 15,000 (to fit Dilithium5 signatures plus keys on the stack),{' '}
          <code>MAX_SCRIPT_SIZE</code> rose to 100,000 bytes (for complex multi-sig scripts), and{' '}
          <code>MAX_PROTOCOL_MESSAGE_LENGTH</code> is set to 9 MB (<code>MAX_BLOCK_SERIALIZED_SIZE</code>{' '}
          plus 1 MB headroom for P2P block propagation).<Cite n={1} />
        </p>
      </section>

      <section id="witness-discount">
        <h2>The Witness Discount Question</h2>
        <p>
          Bitcoin&rsquo;s SegWit upgrade introduced a witness discount: witness data (signatures and
          public keys) counts at 1/4 weight, while non-witness data (outputs, scripts) counts at full
          weight.<Cite n={3} /> The economic rationale is sound: witness data is only needed for
          validation and can be pruned by archival nodes, while output data (the UTXO set) must be kept
          permanently. The discount rewards transactions that use more prunable witness space relative to
          permanent UTXO space.
        </p>
        <p>
          For quantum-resistant transactions, where the witness dominates transaction size, the discount
          matters even more. Without it, Dilithium5&rsquo;s 7,233-byte witness costs the same block weight
          as 7,233 bytes of UTXO data, erasing any economic signal about what is prunable.
        </p>
        <p>
          The BTQ project initially disabled the witness discount (setting weight equal to serialized
          size) for simplicity, but community analysis quickly surfaced the consequence. With output bytes
          and witness bytes costing the same weight, nothing discourages bloating the permanent,
          unprunable UTXO set relative to prunable witness data, exactly the economic signal SegWit&rsquo;s
          discount exists to send. Note: disabling the discount does not shrink chain growth, either; if
          anything, it lets blocks carry slightly more serialized data since the per-byte penalty on
          non-witness data is removed.
        </p>
        <p>
          The fix was to restore and increase the witness scale factor to 16 (up from Bitcoin&rsquo;s 4),
          so witness data counts at 1/16 weight.<Cite n={1} /> That stronger discount reflects the reality
          that in a Dilithium world, an even larger share of each transaction is prunable witness data.
          The per-input witness overhead (7,233 bytes) at the 1/16 discount contributes ~452 virtual bytes
          to the block (weight &divide; 16), versus ~26 virtual bytes for ECDSA&rsquo;s ~105-byte witness
          under Bitcoin&rsquo;s 1/4 discount. In summary, the heavier discount narrows the gap from ~69x in raw witness
          bytes to ~17x in block-weight terms. This softens the cost, but does not erase it.
        </p>
      </section>

      <section id="chain-growth">
        <h2>Chain Growth and Node Viability</h2>
        <p>
          Chain growth rate determines who can run a full node, the foundation of Bitcoin&rsquo;s
          decentralization. The arithmetic is straightforward as outlined below:
        </p>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Bitcoin</th>
                <th>BTQ (8 MB, 1-min)</th>
              </tr>
            </thead>
            <tbody>
              {CHAIN_GROWTH.map((row) => (
                <tr key={row.metric}>
                  <td>{row.metric}</td>
                  <td>{row.btc}</td>
                  <td>{row.btq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          The ceiling rows are the absolute serialized maximum, 8 MB per block × 1,440 blocks per day, a
          worst case scenario for an early network.<Cite n={5} /> In practice BTQ blocks are far from full during
          bootstrapping; the realistic rows assume blocks about half full, the standard planning baseline.
          A full block of ordinary two-input Dilithium5 P2MR payments is itself weight-limited to ~6.8 MB
          (~9.7 GB/day); the 11.5 GB/day ceiling is approached only by witness-dominated blocks. The
          limits still matter because they define the maximum stress the network can sustain, and an
          attacker with enough funds could fill blocks toward this level.
        </p>
        <p>
          The growth rate is manageable with modern hardware. Provisioning roughly 1.5 TB covers an
          archival node&rsquo;s first year (about 8 TB over five years) against a realistic ~1 TB of annual
          growth; a pruned node, which validates every block but retains only recent blocks plus the UTXO
          set, needs about 50 GB. That is a meaningful increase over Bitcoin&rsquo;s ~90&ndash;100 GB per
          year, but it stays within reach of today&rsquo;s commodity hardware. This is an inherent cost of quantum
          resistance: larger signatures mean more data, however you structure the blocks. The design goal
          is to keep that cost manageable, not to eliminate it.
        </p>
      </section>

      <section id="emission-schedule">
        <h2>Emission Schedule and Block Timing</h2>
        <p>
          Block timing interacts with the emission schedule in ways that are easily misunderstood. BTQ
          adopted 1-minute blocks (10x faster than Bitcoin) to compensate for the reduced per-block
          transaction capacity. Faster blocks mean more total block space per hour, partially offsetting
          the ~39x transaction size increase.<Cite n={1} />
        </p>
        <p>
          But Bitcoin&rsquo;s halving schedule is defined in block count, not clock time. With
          Bitcoin&rsquo;s 210,000-block interval and 10-minute blocks, halvings land every ~4 years. With
          1-minute blocks and all else constant, halvings would land every ~5 months, burning through the
          entire 21 million coin supply in under 3 years.
        </p>
        <p>
          The fix is to scale the interval proportionally: 2,100,000 blocks (10x the Bitcoin interval) at
          1-minute spacing reproduces the same ~4-year halving cadence. The block reward was set to 5 BTQ
          (against Bitcoin&rsquo;s initial 50 BTC), with the same 21 million total supply cap. The
          legacy difficulty retarget window was set to 20,160 blocks (2 weeks at 1-minute spacing,
          matching Bitcoin&rsquo;s 2-week retarget), later superseded by per-block LWMA retargeting from
          block 1.<Cite n={1} />
        </p>
        <p>
          Getting these parameters right is critical. Errors in the emission schedule affect miner
          incentives, supply dynamics, and network security. During development, community review caught a
          mismatch where block timing was set to 10 minutes while the halving interval assumed 1-minute
          blocks, which would have produced ~40-year halvings. It was corrected during testnet deployment,
          a reminder of why live testing and public code review matters for consensus-critical parameters.
        </p>
      </section>

      <section id="no-free-lunch">
        <h2>No Free Lunch</h2>
        <p>
          The block size analysis points to one constraint: quantum resistance has a storage cost, and no
          amount of engineering eliminates it. You can redistribute the cost through witness discounts,
          offset reduced throughput with faster blocks, and manage chain growth through pruning and
          archival strategies, but the data itself has to exist somewhere.
        </p>
        <p>
          Every proposed answer to Bitcoin&rsquo;s quantum vulnerability faces the same constraint.
          BIP-360&rsquo;s P2MR addresses (originally drafted as P2QRH) carry the same signature size
          overhead.<Cite n={4} /> Any post-quantum scheme adopted by Bitcoin Core will require consensus
          changes to block weight calculations, script limits, and possibly block timing. The question is
          not whether to pay this cost, but when and how.
        </p>
        <p>
          Projects such as Bitcoin Quantum provide practical datasets for evaluating these tradeoffs. Theoretical
          chain-growth calculations are easy to dismiss. Metrics gathered from a live hardened network processing real
          transactions are harder to ignore, and easier to use as the basis for informed protocol design.
        </p>
      </section>

      <section id="references">
        <h2>References</h2>
        <ol className="references">
          {REFERENCES.map((ref) => (
            <li key={ref.id} id={ref.id}>
              {ref.cite}
            </li>
          ))}
        </ol>
      </section>
    </GuideLayout>
  );
}
