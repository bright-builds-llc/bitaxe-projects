# Hydrapool v2.7.0 solo payout proof

[Architecture](../../ARCHITECTURE.md#pool-admission) · [P1 roadmap](../../ROADMAP.md#p1-prove-independent-solo-mining) · [Sanitized results](../evidence/2026-12-20-hydrapool-v27-solo.json)

The first independent-pool milestone passed on isolated regtest. The actual [Bright Builds Hydrapool v2.7.0 binary](https://github.com/bright-builds-llc/hydrapool/commit/0246e99b50eef555cc105665dced68b385c137ff) used the [pinned Bright Builds P2Pool V2 library](https://github.com/bright-builds-llc/p2poolv2/commit/be7da322e4bc044417c89acebabb7386ffe232cc). Hydrapool ran without a Gate Authority, Pool Adapter, management account or physical miner.

Two miners connected through standard Stratum V1 with different wallet addresses. Each first job contained that miner's direct reward and the service's configured share. The runner decoded the jobs, reconnected one miner and observed two cross-session job submissions rejected. Each miner then submitted a confirmed block containing a fee-paying transaction. The runner checked both block coinbases against the jobs and Bitcoin Core's subsidy and fee totals.

| Policy       | Miner A block                                        | Miner B block                                        | Control                            |
| ------------ | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------- |
| 2.1% service | 4,895,001,026 sats to A, 105,000,021 sats to service | 4,895,001,026 sats to B, 105,000,022 sats to service | Two miners and two accepted blocks |
| 1.5% service | 4,925,001,032 sats to A, 75,000,015 sats to service  | 4,925,001,033 sats to B, 75,000,015 sats to service  | Fresh pool run with changed policy |
| 0% service   | —                                                    | —                                                    | A received all 5,000,001,047 sats  |

The first block in each run carried a 1,047 satoshi transaction fee. The second carried 1,048 satoshis. The service amount was `floor((subsidy + transaction fees) × basis points / 10,000)`. Whole-satoshi remainder went to the miner. Both forks passed strict Clippy, builds, Cargo tests and Bright Builds checks. The shared library also passed 1,985 Nextest cases, with one skipped. Its 49 file-length exceptions were checked against the exact upstream v0.19.1 revision and recorded by path.

The test used Bitcoin Core 31.1, disposable wallets and the [repeatable Hydrapool harness](https://github.com/bright-builds-llc/hydrapool/blob/0246e99b50eef555cc105665dced68b385c137ff/scripts/p1/README.md). The binary SHA-256 and exact source commits are in the sanitized result. Pure tests reject incorrect payout amounts and scripts. A separate network test returned a rejected Bitcoin Core proposal for each of two authorized miners and confirmed neither received a job. A test that injects malformed payout bytes before the proposal remains open. The full Bitcoin Work Gate journey, live fee changes, mainnet deployment, and physical hardware remain separate work. The existing zero-fee Gate path was not modified.
