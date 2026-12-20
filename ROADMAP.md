# Delivery roadmap

[Home](README.md) · [Architecture](ARCHITECTURE.md) · [Cross-repository work](ORCHESTRATION.md) · [Compatibility](docs/compatibility.md)

**M0 status** — [Both regtest journeys passed](docs/compatibility.md#regtest-rehearsals-on-2026-12-19) after the Gate cleared all four role profiles. The remaining baseline work needs an agreed firmware revision, an isolated checkout and separate hardware evidence.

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
- [ ] Complete the firmware host and image checks in the [verification sequence](docs/compatibility.md#verification-sequence) on a dedicated checkout and record the image digest.
- [x] Rehearse the reference journey with simulated serial and standard Stratum workers. Record [separate results](docs/compatibility.md#regtest-rehearsals-on-2026-12-19).
- [ ] On a named reference board, demonstrate consent, credited work, one successful redemption, a refused replay, and restoration after success and interruption.
- [ ] Publish the first scoped compatibility record, including gaps. Repeat on the second board before extending the claim to it.

If a candidate fails, keep the failing revision and first failure in the record. Assign the fix to the producer or consumer whose contract is broken. Do not silently substitute the tip of another branch.

## M1 Demonstrate work before email

Decide the signup session lifetime, resend behavior, provider idempotency and recovery path. When implementation starts, create `bitaxe-worker-management` with a minimal relying backend, browser integration and test mailbox. Use the existing Gate SDK. Exercise the new protected action against the reference policy before adding the fleet dashboard.

- [ ] Direct email requests without work, expired signup sessions and invalid proofs send nothing.
- [ ] Two concurrent recipient submissions produce one recipient binding. Replaying a pass cannot enqueue a second signup.
- [ ] A lost response and a service restart recover the same outcome. Test a delivery timeout without assuming the provider deduplicates requests.
- [ ] An unverified address creates no account. Successful verification creates one account with no device rights. Check that no email reached Gate records.

## M2 Monitor a remote fleet

Start with read-only telemetry. Decide stale-state timing, retention, export and deletion before collecting pilot data.

- [ ] Require fresh strong authentication and local confirmation per device. Reject pairing by serial number alone.
- [ ] Pair two devices, unplug USB, close the original browser and inspect the account on another network. Compare readings with local observations.
- [ ] Disconnect, reconnect and revoke one device. Mark stale data visibly and leave the other miner unaffected. A second account cannot read or control either device.
- [ ] Before enabling remote commands, test expired and replayed operations across reconnects, local overrides and the command audit trail.

## M3 Renew the whole account

Record the term, exact work requirement, grace period and effect of early or late renewal. Use an explicit product policy for the pilot. Defer cost modeling until usage is meaningful.

- [ ] Either miner can satisfy a dedicated renewal alone. No block discovery is required. Verify restoration of both running and previously paused states in separate runs.
- [ ] Duplicate accepted events, repeated redemption and execution retries extend the subscription once. A signup pass cannot authorize renewal.
- [ ] After lapse, demonstrate local mining, account recovery, device revocation and a fresh renewal without relying on paid remote features.

## P1 Prove independent solo mining

The [two-client Hydra investigation](docs/research/hydra-solo-payouts.md) found that both first jobs paid the bootstrap address, even at 210 basis points. Next, test a per-session solo payout mode on regtest. Maintain the operator application in our Hydrapool fork and the shared engine changes in our P2Pool V2 fork. Keep the Gate’s existing patch set reproducible and defer upstream PRs. Specify headless acceptance, missing-address behavior and rounding before admitting split jobs.

- [ ] Keep the current zero-fee profile reproducible. Add separate vectors for the [published reward policy](README.md#solo-reward-policy), including fractional satoshis and changes of policy revision.
- [ ] On a controlled test network, produce blocks for two different miners and inspect the actual coinbase outputs, including transaction fees. Swap destinations, alter a fee and reject an invalid proposal before work reaches a miner.
- [ ] Reconnect across a new template and a fee change. Existing consent stays in force. New terms apply only to newly accepted work.
- [ ] Stop the Authority and adapter during ordinary mining. Demonstrate continued public job delivery and block submission. Restore the Gate path and verify work attribution once.

## M4 Rehearse the hosted pilot

- [ ] Pick a host, supported board and pinned release set. Separate test and production credentials. Document service ownership, support contacts and recovery steps.
- [ ] Resolve the [firmware distribution questions](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/blob/master/reference/README.md), including inherited fonts, corresponding source and notices. Review pool patch distribution, consent, privacy, retention and operator terms.
- [ ] Repeat signup, pairing, two-device observation and dedicated renewal against the admitted split profile. Confirm the terms shown match actual jobs.
- [ ] Exercise a relay outage, Gate outage, database restore and rollback. Verify no repeated email, entitlement or stale command. Record the last compatible versions and recovery limits.

## M5 Add opt-in pool earning

Define how a pool session links to an account without disclosing the account to the engine. Decide the accounting interval and unlink behavior. Test that joining, leaving and reconnecting preserve ordinary mining. Anonymous sessions earn no account benefits. Replaying events or overlapping a dedicated challenge cannot count the same work twice.

## Later decisions

Revisit other managed hardware after a second implementation can exercise the worker contracts. Consider longer history, mobile clients and signed remote updates separately. We have deferred transferable credits and shared pool balances.
