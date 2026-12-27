# Supervised M3 acceptance on Gamma 601 and Ultra 205

[Approved plan](gate-fleet-renewal-plan.md#4-supervised-board-sessions) · [AWS software evidence](evidence/2026-12-24-aws-gate-fleet.json) · [Original verifier design](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/d03c040d408fee2734a390b0e8382beeeac49e69/scripts/preflight/pool-earned.md)

**Both cancellation controls passed.** The [Gamma 601](evidence/2026-12-27-gamma-601-gate-fleet.json) and [Ultra 205](evidence/2026-12-27-ultra-205-gate-fleet.json) each extended one lease and returned to pause while the other miner stayed idle. Both boards later passed [expiry and physical USB loss](evidence/2026-12-27-oled-and-independent-stops.json) on the OLED fix. After a [powered-off reseat](evidence/2026-12-27-ultra-205-oled-reseat.json), the Ultra passed a short idle check. Before applying load, check for new display, INA260 and watchdog errors and confirm the screen is updating. Stop if the fault recurs. The [physical earned sessions](evidence/2026-12-27-earned-renewals.json) passed in order. The [physical Gamma relay outage](compatibility.md#physical-relay-outage) passed with the Ultra as the idle control. The [Gamma running baseline](compatibility.md#running-local-mining-during-lapse) passed with a disposable lapsed account.

The [software recovery record](compatibility.md#subscription-lifecycle-and-recovery) covers lapse, revocation, delivery faults, simulated relay loss and emulated handback. Keep those clock changes, destructive revocation and synthetic completions confined to disposable fixtures. For a physical lapse check, use an isolated test account and preserve the pilot term and pairings.

Use the existing paired pilot, home Wi-Fi and private regtest only. Keep cellular, separate-network checks, Mac-offline testing, mainnet and external email delivery deferred. Leave enforcement off. Do not repeat signup or pairing. No flash is planned.

## Closed preflight on December 27 UTC

The M3 pilot now uses the Gate and management images pinned in the [AWS record](evidence/2026-12-24-aws-gate-fleet.json). The one-time account trial survived a management restart. Existing passkeys, pairings and revocations matched the encrypted pre-migration snapshot. Enforcement remained off and mail stayed local. No renewal intent or receipt was created.

The operator checked all three served profiles through loopback HTTPS with public ingress closed. Both release bundles matched the accepted digests. The reject-all profile admitted the Gamma and Ultra. Each earned profile admitted only its selected model, with the ordinary CPU backend stopped and zero sessions, accepted shares and credited hashes. These are configuration checks. Neither miner was contacted.

Both preview ports were closed afterward. Normal services and certificates passed the final health check at regtest height 136. The host was parked with no inbound rules or public regtest address. The new pilot remains installed. The owner and operator must start a new supervised window before any physical access.

## Owner preparation

- [ ] Reserve about 45–60 minutes per board and 20–30 minutes for joint recovery. Allow up to 16 additional minutes for the operator to drain an earned profile. Split the sessions across days if necessary.
- [ ] Have both labelled miners available on independent supplies with cooling, a USB data cable, desktop Chrome, the existing passkey and a second dashboard on home Wi-Fi. Close other serial clients. Both boards can remain connected by USB for routine work. Keep both miners paused with mining on boot disabled. If either state is uncertain, wait for the read-only inspection before changing power or settings.
- [ ] Wait for the operator's cue before touching a cable. Remove only the selected USB **data** cable during a pull. Leave both power supplies, fans and the router connected. No BOOT or RESET presses.
- [ ] Stay with the boards and watch the displays and fans. Report any anomaly immediately. Keep credentials, local addresses, private identifiers and codes out of shared evidence.

## USB selection

The two boards share the same USB vendor and product IDs. Select the target by the unique registered device identity and check the matching LAN identity, board revision and application. Check that the selected port is idle and still belongs to the target immediately before opening it. Stop if the identity is missing, ambiguous, busy or changes. Never select the first available port. The local test bridge uses the [infrastructure selector](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/d03c040d408fee2734a390b0e8382beeeac49e69/scripts/usb-update/update.py) for this check.

Request a cable change only when needed for the test, such as data loss or an independent cold boot, or when a tool cannot safely isolate the intended device. Keep the peer connected if the test permits. The cancellation runs used one USB connection at a time. The later updates and interruption tests selected each board with both USB cables attached. Only the target cable was removed during each loss case.

## Operator preflight at each start

1. Verify regtest, no ingress, no outstanding preview and enough of the four-hour host window for shutdown. Recheck Core sync after every restart. A parked tip can go stale again. Stop if the baseline health or certificate check fails. Do not issue work to fix a failed preflight.
1. Match release images against the AWS record. Recheck the live lease signer and signed capabilities against the dual-board archive at firmware `a3dcac6c`. Match the selected board privately against its registry, firmware commit and application ELF. Stop on an identity or revision mismatch.
1. Start with the reject-all profile. Commands below run from the pinned infrastructure checkout. The profile switch closes ingress. Verify the ordinary CPU pool is stopped, the intended loopback backend is alone and the served browser bundle and worker list are correct **before** granting restricted access to the home network. Do not expose the ordinary CPU pool.
1. Confirm the same two paired reporters, sign-in, baseline expiry and receipt count on the dashboard. Record UTC, the prior paused state and a private comparison of saved settings. Check primary and fallback isolation, clock, TLS, fan and sensor readings locally. Recheck any anomalous supply readings before applying load. The Gamma previously reported 5.453 V at idle on a labelled 5 V / 6 A adapter. No independent meter reading was available. Check free internal memory, stack margins and reset history where available.
1. Confirm the session is within the owner’s authorized scope and supervision is available. Disclose the test-only miner and service destinations, 97.9% and 2.1% respectively, zero additional pool fee, work and time limits, and cancellation behavior. The operator supplies the prevalidated regtest destination privately. Do not substitute a personal address. No public-chain submission, wallet credit or payout.

## Run order

| Profile                     | Selected worker | Control        | Expected result                                                                                           |
| --------------------------- | --------------- | -------------- | --------------------------------------------------------------------------------------------------------- |
| Reject all                  | Gamma 601       | Ultra 205      | Extend the signed lease at least once, cancel, restore pause. Repeat with expiry and a separate USB pull. |
| Reject all                  | Ultra 205       | Gamma 601      | Repeat all three. Check for display freezes, blanking or I²C failures through ramp and cooldown.          |
| Isolated relay interruption | One reporter    | Other reporter | Only the disconnected reporter may go stale. Verify one offline incident and one recovery.                |
| Earned, difficulty 512      | Gamma 601       | Ultra 205      | 32 accepted shares cross the threshold. Verify one extension.                                             |
| Earned, difficulty 256      | Ultra 205       | Gamma 601      | 64 accepted shares cross the threshold. Verify a second extension on the same account.                    |

**Controls.** Run `scripts/preflight/transport open`. The transport page is a zero-credit control. Keep serial heartbeats flowing while withholding renewal for the expiry case. For cable loss, wait for confirmed work, cue the owner and independently observe the disconnect and Wi-Fi stop. Distinguish a recorded device reason from a host observation. The transport fixture closes a socket at 60 seconds. Require independent lease evidence before attributing a stop to expiry.

Observe at least two readings spanning active work from each miner at the nominal ten-second cadence. Stop for an unexplained 45-second gap. For the deliberate outage, interrupt only the selected monitoring connection while checking the bounded lease and peer. Cancel before the socket limit. Keep the affected relay isolated past five minutes for the offline check, then restore it. Never extend hashing to wait for an alert. Observe the in-app incident and local queue. Do not revoke real pairings.

**Earned sessions.** Close each prior profile with `scripts/preflight/transport close`. Start each verifier only once the operator and owner are ready. Choose exactly one command per attempt.

- For the Gamma, run `BWG_EARNED_BOARD=601 scripts/preflight/transport earned`.
- For the Ultra, run `BWG_EARNED_BOARD=205 scripts/preflight/transport earned` only after closing the Gamma profile.

Use the verifier revision recorded in the physical results. Require its final-share delivery window and a fresh zeroed budget. Verify the matching board alone is admitted and all counters start at zero. Confirm the passkey in the fleet and review the terms in Gate. The verifier has a 15-minute lifetime from launch. The challenge, renewable 60-second work lease, two-minute pass and 30-day account term are separate clocks. Track actual accepted work. Neither elapsed time nor hashrate establishes credit.

After verified restoration, reconcile the verifier, adapter and Authority totals against 70,368,744,177,664 expected hashes. No synthetic threshold, manual credits or carryover. Require exactly one receipt and a new expiry of `max(previous expiry, accepted redemption time) + 30 days`. Confirm both miners share it. Check refusal of replay without altering the receipt. On an ambiguous response, use **Check renewal** for the original attempt. Do not spend again or start the next board until resolved.

## Running baseline during lapse

Use a disposable, enforced account for the Gamma and a separate active control for the Ultra. Route only monitoring traffic to the temporary service. Authenticate the existing public keys and close connections for unexpected keys without sending an unpair or revoke response. Keep the pilot database and its clock unchanged. Verify stored sample counts and latest readings stay fixed after lapse while valid telemetry continues to arrive.

Before resuming local work, verify pause, disabled mining on boot, disabled fallback and both pool slots pointing at the isolated TLS fixture. The firmware’s password mask preserves the old password and Stratum V1 sends it to the selected server. Use an owner-approved private endpoint that discards authorization without logging it. Keep the original masked configuration private until restoration is verified.

Require submissions on both sides of lapse. Allow the initial Gate connection to stop local work and wait for cooldown before connecting again. After cancellation, require a fresh local job and a matching submission without another resume request. Pause the miner, verify core power down and zero hashrate, then restore and compare all visible pool fields. Recheck the two original pairings and account term before closing access.

## Stop, restore and record

Stop on loss of supervision, unexpected destination, network or fee, unsafe readings, display or cooling fault, reset, broken isolation or unclear restoration. Verify zero hashrate, the pause flag after the quiet period, unchanged pool settings and continued pairing independently. Exercise a running baseline only if every route can be isolated to non-paying test work. Otherwise record that case as blocked.

Save redacted per-board timings, revisions, work totals, stop reasons, sample gaps, restoration and before/after term evidence. Close access first, close the preview and wait for safe drain. If rollback is necessary, block new starts, retain accepted actions and receipts, and reconcile pending work before any restore. Never restore a pre-trial snapshot over new work. Never delete a preview marker to force recovery. Verify ordinary service health behind closed ingress, withdraw temporary DNS, park compute and confirm both boards paused.
