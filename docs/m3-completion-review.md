# M3 completion review

[Roadmap](../ROADMAP.md#m3-renew-the-whole-account) · [Acceptance criteria](gate-fleet-renewal-plan.md#5-release-and-rollback) · [Compatibility record](compatibility.md) · [M4 plan](m4-hosted-pilot-plan.md)

**Decision on December 27, 2026 · Close M3 for private regtest.** A signed-in owner used either physical miner to earn one 30-day extension for the same two-device account. Each renewal was applied once. Losing hosted monitoring did not take away local mining. Proceed with private M4 preparation. External admission remains on hold.

## What earned the two terms

The [earned session record](evidence/2026-12-27-earned-renewals.json) starts with a trial expiring January 26, 2027 at 03:46:20.330 UTC. Both redemptions were early, so each preserved unused time. The time of day stayed fixed.

| Worker    | Difficulty | Accepted shares | Longest gap across the fleet | Pass time remaining | New expiry in UTC |
| --------- | ---------: | --------------: | ---------------------------: | ------------------: | ----------------- |
| Gamma 601 |        512 |              32 |                     10.055 s |                73 s | February 25, 2027 |
| Ultra 205 |        256 |              64 |                     11.658 s |                92 s | March 27, 2027    |

The review recomputed the work from each assigned target. Each total was 70,369,817,935,872 expected hashes, 1,073,758,208 above the 2^46 threshold. Removing one share from either run leaves it short. The verifier count, adapter acknowledgements and Authority events agreed. Both workers returned to pause. Both replay attempts returned HTTP 401. Two distinct redemptions produced two receipts, 60 days in total and no pending renewal.

The jobs were isolated and non-paying. The signed offer specified 97.9% to the test miner, 2.1% to the service and zero additional fee. No block, wallet payment or synthetic completion contributed to these terms. [Independent pool evidence](evidence/2026-12-20-private-staging.json) covers actual regtest coinbase outputs separately.

## Review of the seven roadmap checks

| Check                               | Finding                                                                                                                                                                                                                                     | Evidence                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Local integration                   | Passed. Two reporters, explicit cancellation, disconnect and expiry. A verified software share supplied 429 expected hashes. Synthetic completion was separately marked.                                                                    | [Local rehearsal](evidence/2026-12-24-gate-fleet-renewal.json)     |
| Private AWS rehearsal               | Passed. Both simulated reporters remained fresh. Synthetic delivery recovered a dropped reply, refused replay and produced exactly two receipts.                                                                                            | [Ohio rehearsal](evidence/2026-12-24-aws-gate-fleet.json)          |
| Either physical worker earns a term | Passed. The table above reconciles real work, restoration and ordered expiry changes on one account.                                                                                                                                        | [Full-threshold runs](evidence/2026-12-27-earned-renewals.json)    |
| Duplicate work and delivery         | Passed. Duplicate and late events yielded one issuance. On each of two clean rehearsals, four callback attempts across two management restarts applied two distinct actions once each. Signup and renewal were isolated.                    | [Recovery matrix](evidence/2026-12-27-m3-lifecycle-recovery.json)  |
| Lapsed account access               | Passed on disposable identities. Existing-passkey sign-in, retained export, revocation, early and late renewal, notice suppression and resumption without pairing again were exercised.                                                     | [Lifecycle record](evidence/2026-12-27-m3-lifecycle-recovery.json) |
| Running local baseline              | Passed on the Gamma. A disposable clock crossed grace. The service discarded 23 readings, while the miner kept submitting locally. After Gate restoration a new job arrived at 15.801 s and a submission at 29.159 s without manual resume. | [Running lapse](evidence/2026-12-27-running-lapse.json)            |
| Physical relay interruption         | Passed on the Gamma. One offline alert after 316.245 s, one recovery and no duplicate local mail. The Ultra stayed online. Both pairings and the pilot term survived.                                                                       | [Relay outage](evidence/2026-12-27-physical-relay-outage.json)     |

## Failure and safety checks

- The [Gamma](evidence/2026-12-27-gamma-601-gate-fleet.json) and [Ultra](evidence/2026-12-27-ultra-205-gate-fleet.json) each extended a lease once and cancelled. Both reporters supplied at least two readings during each confirmed work interval. Neither cancellation issued a pass or changed expiry.
- [Independent stops](evidence/2026-12-27-oled-and-independent-stops.json) began at 60.530 s on Gamma and 60.348 s on Ultra with heartbeats still present. The host observed stops 2.681 s and 1.593 s after the respective USB losses. These are stop onset times. Both devices completed cooldown and returned to pause. The first inconclusive Gamma pull is retained separately.
- A Gamma browser timeout and a lost final delivery granted no time. During the latter, the verifier had accepted 32 shares and the Authority recorded 31. The [verifier correction](https://github.com/bright-builds-llc/bitaxe-infrastructure/commit/4d578677f1cc25910f45b1ed11664a9688e9a714) closed the work budget immediately and allowed the last event time to drain. Always reconcile a missing receipt before permitting a new attempt.
- The [Ultra OLED reseat](evidence/2026-12-27-ultra-205-oled-reseat.json) and bounded display wait preceded a clean earned run. Long-term connector reliability remains unproven. Board voltage was self-reported. Individual task stack margins were not measured.

## Evidence boundaries and release decision

This review used the committed records and local source checkouts. It did not rerun hardware or cloud tests. All 19 shared fixtures matched. The review verified 16 published test inputs by SHA-256 against the [component record](evidence/2026-12-27-m3-lifecycle-recovery.json). The original cancellation image was `29d40bce`. Independent stops, earned runs, outage and lapse used `a3dcac6c`. Gate `b1ba3562` and Management `6c1ddf1a` are the deployed revisions. Later test commits do not establish a new deployment. The two standalone Hydra tests were skipped in Gate’s Rust suite. The pool has its own acceptance record.

The following distinctions determine what M4 must prove.

- **Signup and access.** The [pilot signup](evidence/2026-12-23-physical-fleet.json) used synthetic threshold completion. Exercise full physical signup and the native browser chooser on a clean candidate. The separate-network and Mac-offline M2 check remains open. Existing-passkey recovery does not cover loss of the only passkey.
- **Operations.** The live pilot retained enforcement off. The disposable lapse advanced only a test clock. M3 exercised local mail queues, restarts and retries. A coordinated restore from backups, a version rollback and reconciliation of an uncertain external send still need explicit drills.
- **Availability.** The physical preview stopped the ordinary pool to isolate the ASICs. M3 therefore does not establish uninterrupted independent mining during a hosted upgrade or Gate failure. M4 must separate those paths and prove continuity before admitting an external participant.
- **Limits.** The running and outage cases used the Gamma as the target. The local job fixture counted submissions without validating their proof of work. Masked pool passwords could not be compared byte for byte. Both boards were finally paused, the real term and pairings were preserved, and staging was closed and parked.

Keep cellular, mainnet, external enrollment, remote commands and ordinary-mining subscription credit outside this decision.
