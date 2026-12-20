# Can one Hydra pool pay each solo miner 97.9%?

[Architecture](../../ARCHITECTURE.md#pool-admission) · [P1 roadmap](../../ROADMAP.md#p1-prove-independent-solo-mining) · [Regtest baseline](../compatibility.md#regtest-rehearsals-on-2026-12-19)

**Project clarification on 2026-12-19.** Hydrapool is the operator-run mining pool in [256foundation/hydrapool](https://github.com/256foundation/hydrapool). P2Pool V2 is a separate project in [p2poolv2/p2poolv2](https://github.com/p2poolv2/p2poolv2). Hydrapool depends on P2Pool V2 library crates. The Gate's pinned executable is the P2Pool V2 node configured in `hydrapool` mode. The source analysis and regtest observation below apply to that executable. They do not test the separate Hydrapool binary. The official [two-ledger explanation](https://hydrapool.org/explanation/two-ledgers) describes the relationship.

**Owner decision.** Maintain a [Bright Builds Hydrapool fork](https://github.com/bright-builds-llc/hydrapool) and keep upstream pull requests out of P1. The tested library change currently lives in a local branch of [our P2Pool V2 fork](https://github.com/bright-builds-llc/p2poolv2), because the Gate pin and Hydrapool both use that library. Keep ordinary Stratum V1 access independent of Bitcoin Work Gate (BWG). Use the Gate's Pool Adapter to map consented sessions onto that same pool. Do not expose the current single-address profile as a public multi-user solo pool.

Hydra already accepts multiple workers and a fee of 210 basis points. The missing capability is choosing the correct miner for each job. A miner must know that if their job finds a block, its coinbase transaction already pays them the agreed amount. Neither accumulated shares nor the time of discovery should change that allocation.

## What two clients actually received

I tested the [Gate's pinned Hydra build](../evidence/2026-12-19-regtest.json) directly on an isolated Bitcoin Core 31.1 regtest node. In each run, two simultaneous Stratum connections authorized successfully with distinct temporary wallet addresses A and B. The configured solo and bootstrap addresses were both A. The second run added a third address S for the service. Each run used a fresh share database, no donation and mandatory job admission.

| Fee    | Authorized miner | Decoded first job, spendable outputs | Expected under solo terms                    |
| ------ | ---------------- | ------------------------------------ | -------------------------------------------- |
| Off    | A                | A receives 50 BTC                    | A receives 50 BTC                            |
| Off    | B                | A receives 50 BTC                    | B receives 50 BTC                            |
| 210 bp | A                | A receives 50 BTC                    | A receives 48.95 BTC and S receives 1.05 BTC |
| 210 bp | B                | A receives 50 BTC                    | B receives 48.95 BTC and S receives 1.05 BTC |

These are **regtest transaction amounts**. The observer submitted no shares or blocks. No payout occurred. All four jobs also included a zero-value commitment. Each run logged two successful job admissions. The existing check accepted those jobs because it checks the single configured destination, even when the authorized miner selected B.

**Reproduction.** Use the [regtest stack](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/scripts/hydra-regtest-stack.sh) and [template](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/integration/hydra-solo/config.toml.template) at Gate `f409c96`. I matched the patched Hydra v0.12.0 executable to the standard Stratum rehearsal's SHA-256, `5621e99e4209667536f0838619b01977c5d063be72583a4d89426de9499027c5`. Start Hydra separately for each configuration. For the second, set `fee = 210` and `fee_address` to S under `[stratum]`. Subscribe and authorize both clients against Hydra directly. Reassemble each first `mining.notify` coinbase from the first part, server extranonce, zero-filled second extranonce of the negotiated size and second part. Use Bitcoin Core's `decoderawtransaction` with non-witness serialization. Compare every output with the three wallet scripts. Discard raw addresses and credentials.

The first attempt to generate the fee configuration produced invalid TOML. The table uses the corrected paired rerun. This experiment covers the first job with an empty share history. The findings below about populated history and newer releases come from source inspection.

## Why configuration alone fails

1. **Authorization knows the miner.** Hydra [parses the address and worker suffix](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/stratum/message_handlers/authorize_response.rs#L75-L100). The Gate [maps the selected payout address to the upstream username](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/src/stratum_v1/credentials.rs#L13-L44). An address selects a payee. It does not prove wallet ownership.
1. **Hydrapool calculates a shared payout.** The [mode selector](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/accounting/payout/mod.rs#L38-L52) chooses pay per last N shares (PPLNS). [Donation and fee cuts](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/accounting/payout/payout_distribution.rs#L65-L118) precede [distribution by past difficulty](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/accounting/payout/simple_pplns/payout.rs#L48-L70). An empty history replaces the entire list, including the fee, with the full bootstrap payout. A populated history distributes the remainder among contributors. Neither rule guarantees the finder the remainder.
1. **The shared template already contains the outputs.** The [notifier](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/stratum/work/notify.rs#L81-L119) and [prepared coinbase builder](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/stratum/work/prepared_notify.rs#L242-L301) select payees before [connection-specific notifications](https://github.com/p2poolv2/p2poolv2/blob/8eca024bde6c2de74620dce2f9cc7fb9a544c5c0/p2poolv2_lib/src/stratum/server.rs#L478-L545). Changing a worker label cannot change that transaction.
1. **The Gate patch explicitly enforces one payee.** [Server configuration](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/integration/hydra-solo/p2poolv2-v0.12.0-job-admission.patch#L2166-L2185) selects one expected script. [Validation](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/integration/hydra-solo/p2poolv2-v0.12.0-job-admission.patch#L1050-L1072) requires that script to receive the entire reward plus a separate zero-value commitment. A correct two-payee job would fail this check. Keep that behavior for the original zero-fee profile.

## Would upgrading solve it?

[P2Pool V2 v0.20.0](https://github.com/p2poolv2/p2poolv2/releases/tag/v0.20.0), the latest P2Pool V2 release reviewed, still [selects PPLNS](https://github.com/p2poolv2/p2poolv2/blob/d37565ed8e8b489868954a138ce53e99eeb179ea/p2poolv2_lib/src/accounting/payout/mod.rs#L26-L42), [overwrites fees at bootstrap](https://github.com/p2poolv2/p2poolv2/blob/d37565ed8e8b489868954a138ce53e99eeb179ea/p2poolv2_lib/src/accounting/payout/simple_pplns/payout.rs#L46-L69) and [omits the session addresses from Hydrapool notifications](https://github.com/p2poolv2/p2poolv2/blob/d37565ed8e8b489868954a138ce53e99eeb179ea/p2poolv2_lib/src/stratum/server.rs#L738-L803). Its [200 bp cap](https://github.com/p2poolv2/p2poolv2/blob/d37565ed8e8b489868954a138ce53e99eeb179ea/p2poolv2_config/src/lib.rs#L239-L286) applies to share-chain mode. Hydrapool accepts 210 bp.

I ran `git apply --check` for each of the three [pinned patches](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/integration/hydra-solo/provenance.json) against the unmodified v0.20.0 source. None applied cleanly. This measures patch compatibility only. Prove the design against the known v0.12.0 test stack first. Evaluate a forward port in both Bright Builds forks separately before public deployment.

## Recommended implementation

**Keep standard Stratum V1.** Put the new payout mode in the shared P2Pool V2 library, with no dependency on account identities, subscriptions or Gate availability. An adapter-only rewrite would leave Hydra tracking a different coinbase from the one the worker mined. One instance per user still has the bootstrap problem and multiplies deployment overhead.

### 1. Bind the payout to the job in Hydra

- At authorization, validate the miner's address for the selected network and convert it to a payout script. Bind it to a versioned policy containing the service script, rate, rounding rule and output order. Refuse missing or invalid addresses. Never fall back to the operator's address.
- Share the block template and transaction data. For the first job and every replacement, construct the reward outputs from the session's payout policy before serializing the coinbase. Rebuild lengths for different script types. Keep share accounting for statistics only. Start without caching payout variants.
- Store the exact issued coinbase with its job and session. Use it for share checks and block submission through reconnects and policy changes. Reject submissions under the wrong session. Preserve the independent block submission path.
- Before publishing any job, independently derive the expected outputs from the authorized terms. Reject swapped, extra or missing outputs, incorrect rounding or stale templates. Preserve [Bitcoin Core proposal validation](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/docs/protocol/bwg-0.1-mainnet-job-admission.md#L17-L33). Core acceptance alone cannot verify the user's commercial terms.

### 2. Specify one fee, once

Let `R` be the template's available reward in satoshis, including transaction fees. Use checked wide integer arithmetic. Compute `service = floor(R × 210 / 10,000)` and `miner = R − service`. Pay the miner first, the service second and preserve the required zero-value witness commitment. Disable donations. For a zero fee, omit the service output. Reject a positive fee that rounds to zero unless a separate policy explicitly defines that case.

| Available satoshis |         Miner |     Service |
| -----------------: | ------------: | ----------: |
|      5,000,000,000 | 4,895,000,000 | 105,000,000 |
|        320,000,000 |   313,280,000 |   6,720,000 |
|        320,000,047 |   313,280,047 |   6,720,000 |
|        320,000,048 |   313,280,047 |   6,720,001 |

### 3. Connect ordinary mining and gated work

For a first pilot, give each policy revision a distinct pool endpoint. Keep live sessions on their accepted terms. A changed rate or destination requires new acceptance. Publish the address, rate and revision before ordinary miners configure the endpoint. Decide the explicit acceptance mechanism for unattended miners before launch.

For BWG, use a new signed Pool Offer. The [existing reward fields](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/src/pool_offer.rs#L86-L148) and [widget](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/web/bwg-work-gate.ts#L414-L421) already handle percentages. Recommend `selected_destination_basis_points = 9790`, `pool_fee_basis_points = 0` and `service_fee_basis_points = 210`. The engine's 210 bp cut implements that same service fee. No second deduction.

Keep the [zero-fee offer](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/src/pool_offer.rs#L455-L486) intact. Version the signed terms to bind the service payout script, network, rate and rounding rule. Publish matching schema, client and consent fixtures. Show both recipients before work. The [current commitment](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/src/pool_offer/selection.rs#L57-L73) binds the selected destination and offer ID. Never reuse an offer ID for changed terms. Route each selection to the matching policy, verify the actual job matches the consented outputs before forwarding, and require fresh consent for material changes.

## P1 acceptance tests

1. Repeat the two-client test with fresh stores, then populated share history. A's jobs pay A plus S and B's pay B plus S, even when only the other miner has submitted shares. Decode every initial and replacement job.
1. Change the tip, reconnect and change the policy revision. Exercise different address lengths. Reject cross-session submissions and a one-satoshi mismatch. Confirm the original single-payee profile still passes.
1. Produce one regtest block per miner with transaction fees. Inspect each accepted block's actual coinbase against the independently computed amounts. Include a case that crosses a rounding boundary.
1. Disconnect the Gate and adapter. Ordinary miners must still receive work and submit blocks. Restore gated access and verify that both entry points use the disclosed policy without double fees or duplicate work credit.

The release criterion is correct on-chain payouts for both miners under the split profile. This investigation established the gap. It did not implement that profile or qualify a public pool.
