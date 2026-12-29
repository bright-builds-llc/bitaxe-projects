# Delivery roadmap

[Home](README.md) · [Architecture](ARCHITECTURE.md) · [Cross-repository work](ORCHESTRATION.md) · [Compatibility](docs/compatibility.md)

**Current scope** — [Physical fleet evidence](docs/compatibility.md#physical-fleet-monitoring) covers both paused boards on a shared network. Independent remote access remains open. Follow the [supervised acceptance plan](docs/supervised-acceptance.md) for Gamma 601, Ultra 205 and the separate mainnet decision.

The first product demonstration is a user who completes a challenge, verifies one email address, pairs a miner, unplugs USB and views live readings from another network. The public pool is a parallel project. Its split-payout work can proceed independently of a private signup demonstration using the existing disclosed test profile.

## Sequence

| Milestone                         | Depends on                             | Lead                            | Exit evidence                                                                     |
| --------------------------------- | -------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------- |
| M0 · Reproduce the Gate           | Existing repositories                  | Coordination, Gate and firmware | A revision set with separate fixture, software and hardware results               |
| M1 · Work before email            | M0 for the chosen reference device     | Management and Gate             | One completed challenge opens one signup, with no email before redemption         |
| M2 · Remote monitoring            | M1                                     | Management and firmware         | Two independently paired miners visible after USB disconnect                      |
| M3 · Account renewal              | M1 and an agreed renewal policy        | Management and Gate             | A dedicated session extends the account once. Demonstrate fleet coverage with M2. |
| P1 · Independent solo pool        | Existing Hydra integration             | Pool and Gate                   | Concurrent independent miners receive the agreed split with or without the Gate   |
| M4 · Hosted pilot                 | M2, M3 and P1                          | Coordination and service owners | An external pilot journey, outage drills and a tested rollback                    |
| M5 · Earn through ordinary mining | M4 and explicit account-linking design | Pool and management             | A miner opts in and out without duplicate benefits or service interruptions       |

The proposed sequence leaves dates open. Keep the plan here and link each implementation task from its owning repository.

## M0 Establish a baseline

- [x] Name the candidate revisions, compare the copied JSON fixtures and locate earlier hardware evidence.
- [x] Resolve the browser verification failure and record the result of a fresh run.
- [x] Record Gate verification and the four role results for the revised Gate candidate.
- [x] Complete the firmware host and image checks in the [verification sequence](docs/compatibility.md#verification-sequence) on a dedicated checkout and record the image digest.
- [x] Rehearse the reference journey with simulated serial and standard Stratum workers. Record [separate results](docs/compatibility.md#regtest-rehearsals-on-2026-12-19).
- [ ] On a named reference board, demonstrate consent, credited work, one successful redemption, a refused replay, and restoration after success and interruption.
- [x] Publish the software compatibility record, including gaps. Report physical acceptance separately for each board.

If a candidate fails, keep the failing revision and first failure in the record. Assign the fix to the producer or consumer whose contract is broken. Do not silently substitute the tip of another branch.

## M1 Demonstrate work before email

[Worker management](https://github.com/bright-builds-llc/bitaxe-worker-management) binds a ten-minute grant to the original claimant. It uses a local mailbox by default. An ambiguous SES attempt requires reconciliation.

- [x] Direct email requests without work, expired signup sessions and invalid proofs send nothing.
- [x] Two concurrent recipient submissions produce one recipient binding. Replaying a pass cannot enqueue a second signup.
- [x] A lost response and a service restart recover the same outcome. Test a delivery timeout without assuming the provider deduplicates requests.
- [x] An unverified address creates no account. Successful verification creates one account with no device rights. Check that no email reached Gate records.

## M2 Monitor a remote fleet

Keep monitoring read-only. The [pilot](https://github.com/bright-builds-llc/bitaxe-worker-management#device-pairing-and-monitoring) defines stale state, retention, export and revocation. Verify both physical miners before closing this milestone.

- [x] Verify the simulated two-miner flow, account CSV, revoked reconnect refusal and continued reporting by the other miner.
- [x] Confirm each pairing with a passkey and a local signed device proof. The board name only labels a device.
- [x] Pair two physical miners, close the enrollment window, unplug USB and compare phone readings on Wi-Fi with local observations.
- [ ] Verify access from a separate network with the Mac offline. Keep the staging firewall restricted.
- [x] Observe one physical device becoming stale, offline and online again. Check uninterrupted telemetry for the other miner and isolated exports for a second account.
- [x] Confirm [cold boot recovery on both miners](docs/compatibility.md#cold-boot-recovery-on-both-miners) without USB or fresh pairing.
- [ ] Before enabling remote commands, test expired and replayed operations across reconnects, local overrides and the command audit trail.

Keep destructive revocation on disposable identities until recovery is supported or a physical retirement is explicitly authorized.

## M3 Renew the whole account

**Complete for private regtest.** The [M3 completion review](docs/m3-completion-review.md) reconciles the [original plan](docs/gate-fleet-renewal-plan.md) with the software and physical runs. Both miners can independently renew the same account. Enforcement on the existing pilot remains off.

- [x] [Verify the local software path](docs/compatibility.md#gate-and-fleet-renewal-in-software) with two reporters, per-share accounting, simulated completion and lost-response recovery.
- [x] [Repeat on isolated private AWS regtest](docs/compatibility.md#private-aws-renewal-rehearsal) with disposable state before supervised work.
- [x] [Either physical miner can renew the account alone](docs/compatibility.md#physical-earned-renewals) without a block. Verify return to pause, one receipt per session and refused replay.
- [x] [Verify renewal retries in software](docs/compatibility.md#subscription-lifecycle-and-recovery). Duplicate work, replay and delivery retries produce one term per accepted action. A signup pass cannot authorize renewal.
- [x] With disposable accounts, verify sign-in using an existing passkey, retained export, revocation and a fresh renewal after lapse. Verify both reporters resume without pairing again.
- [x] [Restore running local mining during lapse](docs/compatibility.md#running-local-mining-during-lapse). The Gamma resumed isolated work after Gate cancellation with a lapsed disposable subscription. The pilot term stayed intact.
- [x] [Interrupt the Gamma relay during Gate work](docs/compatibility.md#physical-relay-outage). Confirm the Ultra stays online and only one incident and recovery are recorded.

## P1 Prove independent solo mining

The [initial independent proof](docs/research/hydrapool-v27-solo-result.md) and subsequent [hardening runs](docs/compatibility.md#private-staging-candidate) passed on regtest. The forks remain separate from upstream. The legacy zero-fee profile remains available.

The [Degen Pool statistics plan](docs/hydrapool-dashboard-plan.md) records the [local Hydrapool proof](docs/compatibility.md#degen-pool-local-statistics) and remaining work before publishing ordinary mining statistics.

- [x] Confirm the 2.1% split in two accepted regtest blocks from different miners, including transaction fees and rounding.
- [x] Reconnect a miner, refuse the other miner's job, and repeat with a fresh 1.5% policy and a zero-fee control.
- [x] Run ordinary pool mining without a Gate Authority or Pool Adapter.
- [x] Reject Bitcoin Core proposal responses and withhold jobs from two authorized miners.
- [x] Inject malformed payout bytes at the network boundary and test a live policy change with existing sessions.
- [x] Integrate the new pool profile with signed Gate offers and verify challenge work attribution in a separate milestone.

## M4 Rehearse the hosted pilot

Follow the [M4 hosted pilot plan](docs/m4-hosted-pilot-plan.md). Prepare privately on AWS Ohio regtest. Keep external admission pending until the independent-access check and release review pass. Cellular testing and mainnet remain deferred.

- [x] [Reproduce the private baseline](docs/m4-qualification.md) from six source pins. Compare the firmware archive, served bundles and running Linux images with the manifest. Verify regtest budget alerts and shutdown.
- [x] Test independent ordinary mining across a Gate restart and restore the four stores together on disposable local state. Verify compatible management rollback.
- [x] Verify private [account recovery and the software journey](docs/m4-software-rehearsal.md) with disposable owners, two signed reporters, scoped exports, receipt reconciliation and logical closure.
- [ ] Name the support contact and stop authority. Approve the candidate build, recovery limits and operating window before inviting anyone.
- [ ] Resolve the [firmware distribution questions](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/blob/master/reference/README.md), including inherited fonts, corresponding source and notices. Review pool patch distribution, consent, privacy, retention and operator terms.
- [x] Check the [work-only software path](docs/m4-work-only-preflight.md) in an isolated guest with a simulated Gamma, full-difficulty jobs, disposable credentials and an independent ordinary pool.
- [ ] Use the [single-miner physical plan](docs/m4-physical-acceptance.md) for full-threshold signup and a dedicated renewal on disposable state. Confirm the disclosed split matches actual jobs and the ordinary pool remains independent.
- [ ] Qualify fresh physical enrollment separately. Require two independently paired reporters for the shared-expiry and isolation claim. Run work on one miner only.
- [x] Verify the isolated hosted relay and Gate outages, four-store restore, independent pool and compatible receipt rollback.
- [ ] Rehearse the release transition with durable recovery material and separately approved hosted listeners. Verify a compatible receiver remains available throughout and keep obsolete login routes closed.
- [ ] Close the M2 independent-access gap and complete an approved external pilot journey with a supported recovery path. Record a release decision.

## M5 Add opt-in pool earning

Define how a pool session links to an account without disclosing the account to the engine. Decide the accounting interval and unlink behavior. Test that joining, leaving and reconnecting preserve ordinary mining. Anonymous sessions earn no account benefits. Replaying events or overlapping a dedicated challenge cannot count the same work twice.

## Later decisions

Revisit other managed hardware after a second implementation can exercise the worker contracts. Consider longer history, mobile clients and signed remote updates separately. We have deferred transferable credits and shared pool balances.
