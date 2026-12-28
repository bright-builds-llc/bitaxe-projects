# Gate regression and M3 account renewal

[Roadmap](../ROADMAP.md#m3-renew-the-whole-account) · [Hardware evidence](compatibility.md#cold-boot-recovery-on-both-miners) · [Service boundaries](../ARCHITECTURE.md#subscriptions-and-payouts)

**Goal.** A signed-in owner selects **Renew account**, reviews the terms and chooses one locally connected worker. While that miner works, both miners keep reporting to the dashboard. The selected miner returns to its previous state. A single receipt shows the new expiry for the entire account, including the other miner.

**Scope.** Build and verify locally first, then use private AWS regtest over the existing home network. Keep mainnet, cellular, separate-network acceptance, Mac-offline testing, remote commands, ordinary-mining credits and public rollout deferred. No live destinations, payments, block submissions or user balance. The two physical boards and existing account are preserved. No new repository is needed.

The [M3 completion review](m3-completion-review.md) records the outcome of this original plan. Use the [roadmap](../ROADMAP.md#m3-renew-the-whole-account) for the current checklist.

## What the last tests established

| Starting point                                                                                                                                                                                                                                                                                                                                                       | Consequence for this cycle                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Both physical miners cold-booted on [firmware `29d40bce`](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/29d40bceb4e80b503b5db582087f03cbf0f05063) and reconnected with stored pairings.                                                                                                                                                             | Reuse these images. Test TLS mining and the authenticated WSS relay concurrently, including memory headroom and restoration.                                |
| The [infrastructure page builder](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/822426d8d66af053f6312c8b5ae226089999019d/scripts/preflight/page.mjs) still selects `2b43b389` and Gate `058b913d`.                                                                                                                                                 | Updating the build selector did not change the browser's admitted image. Select the new archive explicitly and match the deployed Gate, browser and signer. |
| The [hardware fixture](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/822426d8d66af053f6312c8b5ae226089999019d/scripts/preflight/pool-gated.mjs) rejects every submission and closes each connection at 60 seconds.                                                                                                                                 | Preserve this negative control. A lease renewal, observed hashrate or a test threshold injection cannot prove earned service.                               |
| [Gate `20d400a`](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/20d400ab49391eb3caf443090e75c76353aef89c/src/challenge.rs) defines account creation only. [Management `4bcfc35`](https://github.com/bright-builds-llc/bitaxe-worker-management/blob/4bcfc35da977d067bf91752bfba336465bb9a190/src/schema.sql) owns accounts, pairings and history. | Add a distinct protected action and versioned policy in Gate. Keep account identity, service dates and renewal history in management.                       |

## How the work fits together

1. Freeze a renewal policy and its signed action contract.
1. In parallel, bring the hardware harness up to date, extend Gate, implement account terms and build the isolated share verifier.
1. Join Gate and management in software with a disposable account and a controlled clock. Prove both success and failure before using real boards.
1. Run supervised tests on each board. Record transport, telemetry, credited work and account changes independently.

The first reviewable change is the corrected browser profile and a repeatable zero-credit regression. Keep subscription enforcement disabled for existing accounts during development.

## Pilot decisions

These are the approved pilot defaults. Version them independently of the pool fee. Use an injected clock to test the whole lifecycle in minutes.

| Decision          | Pilot behavior                                                                                                                                                                                                                                                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Coverage          | One account covers every paired miner. One worker can perform the entire renewal after the owner consents. Pairing or a running relay is never the proof of work.                                                                                                                                                                            |
| Initial access    | Give a new owner a 30-day trial after verified signup and passkey enrollment. Give each existing pilot account one equivalent window on migration. Persist this once. A restart, additional miner or repeated signup cannot reset it.                                                                                                        |
| Dedicated renewal | One separate renewal pass earns 30 days for 2^46 expected hashes (70,368,744,177,664). No block required. This policy is distinct from Standard signup at 2^44.                                                                                                                                                                              |
| Effective date    | Add the term to the later of the current paid-through instant and the accepted redemption time. Early renewal preserves the remaining term. Late renewal starts at acceptance, including in grace. Persist the time used, even if delivery is retried.                                                                                       |
| Grace             | Full access for seven days after expiry. At the grace deadline, pause hosted monitoring and operational alerts. Use exact UTC instants and half-open intervals.                                                                                                                                                                              |
| Lapsed access     | Keep sign-in, recovery entry points, existing grants, device revocation, renewal and export of still-retained history available. Keep local mining and safety independent. No new pairing, new stored samples or offline incidents until renewed. Resume existing reporting automatically on renewal, without inventing history for the gap. |
| Notices           | Send reminders seven days and one day before expiry. Use in-app and email channels. Do not send a backlog for migrated or expired terms.                                                                                                                                                                                                     |
| Payouts           | Preserve the single 210 bp test split and disclose both test destinations. This pilot earns service only. No wallet, cash value, time-sliced payout, credit trading or ordinary-pool accounting.                                                                                                                                             |

For example, a term ending on April 30 at noon UTC becomes May 30 at noon if the owner renews on April 25. An owner renewing on May 3 at noon receives service through June 2 at noon. A callback replay leaves that date unchanged. These are independent examples. When testing time boundaries, service enters grace at the exact expiry instant and lapses at the exact grace deadline.

At 1.2 TH/s and 400 GH/s the expected hashing portions are about 59 and 176 seconds respectively. Show estimates from the actual rate, with variability and separate startup and cooldown time. Credit comes from accepted targets. Never promise a duration or bill by the clock.

## Implementation order

### 1. Pin the test environment and agree on contracts

- [ ] **Coordination and infrastructure.** Record exact source and deployed artifact hashes, role configs, board models, original account state and rollback versions. Run `just status`, `just doctor` and `just compatibility`. Use a sanitized policy fixture with an opaque reference, claimant binding, frozen terms, expected work, result and invalid examples. Keep wire definitions and tests in the producing repositories.
- [ ] **Infrastructure.** Update the page generator, simulator, image and deployment checks together. Verify app, ELF, hostname, trust, capabilities and live signer against the installed archive. Reject a wrong board, old image or mismatched issuer before offering Start. Keep the old profile explicitly selectable for historical tests.
- [ ] **Gate and management.** Separate the 60-second Work Lease, normally extended every 20 seconds, from the account subscription. Keep the 15-minute challenge and two-minute pass windows. Record the exact action, policy version, audience and deadline rules. Keep the policy independent of the issuer’s signing-key rotation. Any change to accepted terms requires a new offer and consent.

**Exit check.** Both simulated board identities pass the new admission checks. The original signup and zero-fee controls still pass. No renewal is granted for a lease heartbeat, failed challenge or transport-only test.

### 2. Run four implementation tracks in parallel

| Track | Primary repository                                         | First independently reviewable result                                            |
| ----- | ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| A     | `bitaxe-infrastructure` with firmware and dashboard checks | Current image admitted, two active reporters and no service credit               |
| B     | `bitaxe-turnstile-system`                                  | Signed renewal action with a private test receiver and cross-action refusal      |
| C     | `bitaxe-worker-management`                                 | Versioned account terms, idempotent receipts and access checks with a fake clock |
| D     | `bitaxe-infrastructure` with the Gate adapter              | A bounded share verifier on isolated work, independently checked by the adapter  |

A can run immediately after the pin update. B and C share the action contract. D can use test vectors until B is ready. Join B, C and D before a physical attempt can earn a term. No change to the two pool forks is planned.

#### A. Gate and monitoring regression

- [ ] **Infrastructure and firmware.** Rehearse the existing zero-credit TLS endpoint with the real management service connected. One worker participates at a time. The second stays paired and provides a control. Never attach an ASIC to the scaled CPU pool. Stop the ordinary pool and verify routing before exposing the isolated listener.
- [ ] **Management.** Show which miner is doing work, both miners' fresh samples, and the subscription separately. Keep dashboard access alive in another tab during Gate work. Handle unavailable temperature and pool-counter resets without inventing readings. Record sample timestamps, sequence, fan, power, temperature, accepted and rejected shares, and reconnects. Never count telemetry as work.
- [ ] **Firmware.** Check internal memory, task stack margins, clock readiness, TLS certificate checks and uninterrupted local safety controls while TLS and WSS run together. Reuse the installed build unless a test identifies a defect. Keep pairing separate from an active Gate session.
- [ ] **Regression cases.** Start, renew at least once, explicitly cancel, withhold renewal with USB heartbeats still present, then test unexpected USB loss separately. Interrupt one telemetry connection during work. A relay outage must leave local controls and the bounded lease usable. A Gate outage must leave existing account access and monitoring usable.

**Exit check.** On healthy runs both reporters advance at the nominal 10-second cadence without a 45-second stale interval. Retain at least two samples spanning active work per tested device, extending the supervised observation within its agreed limit if necessary. On deliberate failure, only the affected connection may go stale. Verify restoration and no unintended entitlement after each run.

#### B. Gate authorization and delivery

- [ ] **Management.** Require the signed-in owner and fresh passkey verification. Start one renewal intent per account at a time. Bind its opaque reference to the account, claimant key, exact work requirement, policy snapshot and environment before challenge issuance. Repeated clicks in two tabs return the same pending intent or a conflict. The server derives the account from the authenticated session. Bind the offer version and term to the intent and signed disclosure. A switch to another account cannot redirect the result. No email, account ID or miner identity goes to Gate.
- [ ] **Gate.** Introduce `subscription_renewal` and a dedicated versioned action policy. Extend policy parsing, allowlists, challenge issuance, signed pass claims, policy-specific validation, persistence, OpenAPI and client conformance vectors. Use an authenticated management request to create the action. Keep the reference signup routes unchanged. Both services must reject cross-action, wrong-account, wrong-key, wrong-audience, wrong-network and expired inputs.
- [ ] **Browser.** Review the account benefit, current and projected expiry, worker, target, expected duration range, stop conditions and non-paying test terms before consent. Use the existing possession-bound lease and proof-of-possession redemption. Show credited progress separately from elapsed time and hashrate. On success show restoration and service application as distinct outcomes.
- [ ] **Relying Service.** Atomically consume the pass once and enqueue the renewal action using the existing durable execution path. Deliver a separate authenticated private callback with the reference, claimant binding, redemption ID, acceptance time and frozen policy identity. Derive the benefit from the saved intent. Reject client-supplied dates or durations. Retry transient failures and reconcile exhausted attempts by reference. Keep private callbacks unreachable from the public origin.

**Exit check.** A valid pass can authorize only its intended renewal. Pass replay is refused. A lost HTTP reply is recoverable by checking the original outcome, without repeating the work or spending a pass twice. Measure the remaining redemption window after cooldown. If the pass expires before consumption, show that failure and never extend its validity.

#### C. Account state, dashboard and alerts

- [ ] **Management.** Add migrations for account expiry, renewal intents and immutable receipts. Store one result per intent and redemption with unique constraints. In one SQLite transaction verify the binding, serialize the account update, persist previous and new expiry, and enqueue one receipt notification. An identical callback returns the stored result. If accepted just before expiry, honor the frozen term even if the callback arrives later. A conflicting duplicate fails without mutation. Keep a consumed-reference record after cleanup. Never issue a second attempt while a consumed result is awaiting reconciliation.
- [ ] **Management.** Compute status using server UTC at request time. Exercise exact boundary instants with an injected clock. Check permissions at every read, write and scheduled job. Keep authorized connections alive after lapse but discard samples before storage and suppress device alarms. Show monitoring paused for service expiry, distinct from a miner outage. Require a fresh reading before resuming alerts. Expiry must never be sent as a device revocation or an unknown owner response, which can clear the saved pairing.
- [ ] **Dashboard.** Add a single account-level renewal panel with the current term, grace deadline, one active attempt, verified work, retryable status and receipt history. Provide an actionable recovery path after closing a tab or a service restart. No automatic mining and no new currency balance.
- [ ] **Alerts.** Provide advance reminders, grace and lapse notices and a renewal receipt. Deduplicate by account, term and notice type. Suppress outdated reminders after renewal. Test local mail and in-app delivery independently, including provider timeout. Reconcile uncertain SES sends. Use an approved inbox only for an explicitly authorized live delivery check.

**Exit check.** A callback timeout after commit, simultaneous delivery, replay and process restart leave a single extension and one receipt. Both devices reflect the new term without re-pairing.

#### D. Real share verification without a live chain

- [ ] **Infrastructure.** Keep the reject-all endpoint intact. Add a separately selected, bounded staging backend that can acknowledge real shares against unique synthetic jobs. Require the regtest host marker, isolated trust, distinct test scripts, no chain submission path and no route to a live upstream. Use a hard non-live network target and an invalid parent. Never use the easy CPU network target with an ASIC. Preserve the signed offer, job checks and private loopback adapter.
- [ ] **Gate.** Use the normal [adapter validation path](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/20d400ab49391eb3caf443090e75c76353aef89c/src/stratum_v1.rs) and existing [target accounting](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/20d400ab49391eb3caf443090e75c76353aef89c/src/work.rs). The test backend independently verifies the assigned job and target before acknowledging. The adapter checks again. A submitted result can contribute only once across retries and reconnects. Freeze the assigned target per job. Drop stale jobs and stop accepting new work after completion. Carry no surplus into the next renewal. No direct database credits or synthetic threshold event in an earned renewal.
- [ ] **Test profile.** For software qualification, start around difficulty 512 for the Gamma and 256 for the Ultra. Verify real supported target granularity, safe submission rates and bounded job refresh with software before attaching a board. Do not lower a firmware safety limit. Bound the session independently of the 60-second renewable lease. Propose five minutes of active work per attempt within the challenge lifetime. Cancel on timeout and record partial credit without issuing service.
- [ ] **Negative cases.** Prove refusal of malformed, duplicate, stale, wrong-worker, below-target and post-stop submissions. Reject mismatched scripts, an extra fee, ordinary-pool traffic and unauthorized use of the staging verifier. Block any test pass or callback from extending an account in a different environment.

**Exit check.** Independently recompute the expected work from accepted targets and compare it with the Authority total. Demonstrate that removing valid shares prevents completion and that the transport-only endpoint still credits zero. Keep physical renewal blocked until this check passes.

## Delivery and acceptance

### 3. Join the tracks in software

- [ ] **Local.** Keep a reproducible test for every failure in this matrix. Start Gate, the test backend and management with disposable credentials. Exercise signup separately from renewal. Begin with two owners and two paired simulators on one account. Use a fake clock for date transitions and real protocol messages for work. Run renewal from each worker independently.
- [ ] **Failure matrix.** Test malformed payout, altered terms, untrusted issuer, expired lease, missing consent, duplicate share across sessions, out-of-order events, pass replay, expired proof, concurrent tabs, another account's reference, old callback after retry and a clock boundary during delivery. Out-of-order valid events follow Gate semantics. Rejected events never add service time.
- [ ] **Restart matrix.** Stop management before callback, after committing the term but before responding, and while notifications are queued. Restart the adapter with pending work and restart Gate after consumption. Reconcile the outcome, account expiry, work total, receipt count and outbox rows. A second account cannot see another owner's history or receipt. Prove a new renewal still works after lapse. Keep existing sign-in and revocation available throughout. Use a disposable identity to test actual revocation.
- [ ] **Private AWS.** Pin tested binaries and the actual served page. Check TLS certificates, host and clock, restricted HTTPS and test Stratum, private callback isolation and service health. Repeat the software journey with deployment-specific keys. Never open the ordinary CPU listener to the miners. Plan around the four-hour host stop timer and the existing $150 monthly target.

**Exit check.** A redacted test report demonstrates success, failure, lapse and recovery. The original signup, relay-only and zero-credit test paths still pass. Resolve any ambiguity about duplicate execution before scheduling hardware.

### 4. Supervised board sessions

Reserve two 45–60 minute supervised windows, one per board, after software checks. Allow another 20–30 minutes for the joint outage and recovery tests. These are planning estimates. Use the [existing runbook](supervised-acceptance.md) for identity, cooling, firmware, recovery and operator coordination. No flash is expected. Keep the other miner powered, paired and reporting. Verify the approved test network before every start. Bring the account dashboard up on a second Wi-Fi device before acquiring the USB session.

| Run | Worker and control                          | Required observations                                                                                                                                                                                            |
| --- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Gamma 601 works, Ultra 205 observes         | Confirm fresh samples from both, at least one signed lease extension, cancellation and verified return to pause. No benefit.                                                                                     |
| 2   | Ultra works, Gamma observes                 | Repeat independently. Observe display, fan and temperature at ramp, work and cooldown. Check logs for I²C failures.                                                                                              |
| 3   | Each board separately                       | Withhold renewal while heartbeats continue, then test a separate USB pull under the isolated test load. Verify the original pairing remains, the peer stays fresh and partial work does not extend the term.     |
| 4   | One relay interrupted                       | Keep work and the peer healthy. Verify stale state, one offline incident after the five-minute threshold, authenticated recovery and one recovery incident. Reuse simulator coverage for destructive revocation. |
| 5   | Each board earns one term in a separate run | Prove real accepted shares cross the full threshold with no fixture credit. Redeem once, verify both devices share the new expiry, then replay and confirm no second extension.                                  |

Run both renewals on the same isolated pilot account and reconcile the two receipts in order. Preserve its original expiry separately from the test record. Test the early, late and grace cases on disposable accounts. Never move the system clock or shorten the real owner's subscription to force a test. Verify both a paused baseline and an already-running non-paying test baseline. Use the latter only with every saved primary and fallback destination isolated. Mark that case blocked if it cannot be set up safely.

For the physical pull, the operator disconnects only USB after the confirmed-work cue. Observe the same device over Wi-Fi, then verify the final pause flag after the quiet period. Distinguish device-confirmed expiry from a host-observed stop after cable loss. Never induce overheating or disable safeguards. Stop on identity, network or term mismatch, an unexpected listener, display fault, unsafe sensor reading, reset loop, loss of supervision or failed restoration.

### 5. Release and rollback

- [ ] **Verification.** Run the ordered Rust checks and Gate browser and conformance suites, management `bun run verify` and `node scripts/browser-check.mjs`, infrastructure shell and fixture checks, and firmware host, sanitizer and image checks if firmware changes. Re-run the workspace checks, including shared fixtures. Record skips explicitly.
- [ ] **Deployment.** Publish producer contracts before consumers pin them. Use additive migrations and a disabled-by-default renewal feature. Deploy the receiver before enabling issuance. Verify read-only status and receipts before enabling enforcement. Keep the independent pool operational throughout.
- [ ] **Rollback.** Disable new starts first. End outstanding leases safely. Preserve consumed passes, receipts, pairings and accepted actions. Keep a compatible delivery worker until outstanding outcomes reconcile. Roll back only to schema-compatible builds. Never restore spent work to a reusable state.
- [ ] **Coordination.** Record separate Gamma, Ultra and software results under `docs/evidence/`. Include source and image hashes, policy, environment, work sources, accepted and rejected totals, UTC expiry before and after, relay gaps, stop reason, recovery, and negative controls. Exclude identifiers, addresses, keys, codes, credentials and raw logs. Close access, withdraw temporary DNS and park compute. Leave both miners in the agreed paused state.

**Complete when** each board has passed the combined run, a legitimate renewal extends the account exactly once, expiry and recovery pass the failure matrix, and the evidence distinguishes simulated steps from physical work. This does not close the deferred remote-access checks or qualify a paid service.
