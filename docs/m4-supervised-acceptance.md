# Supervised M4 hardware acceptance

[Qualification](m4-qualification.md) · [Preflight and CI record](evidence/2026-12-28-m4-hardware-preflight.json) · [Operating checklist](m4-pilot-operations.md) · [M4 plan](m4-hosted-pilot-plan.md)

**Next session · Gamma 601 read-only inspection, Ultra 205 as the idle control.** Allow about 10 minutes. The software checks passed. No current board state was observed in this preflight. Installation and live work remain on hold.

## Owner preparation

- Keep both boards on their own supplies with cooling running. Both USB data cables can stay connected to the Mac. Close serial monitors and other browser tabs that hold a port.
- Be ready to watch the display and fan on the selected board. Report flicker, a blank or frozen screen, abnormal temperature or interrupted cooling immediately. Do not move the Ultra’s display connector under power.
- Leave BOOT and RESET alone. No passkey, email code, cable pull or power cycle is required for inspection. Wait for a separate cue if a later check needs one.
- Use home Wi-Fi only. Keep the pilot passkey available for a later dashboard check. Never send a code, key, address or identifier in shared evidence.

## Operator decision for each phase

| Phase                        | Required proof                                                                                                                                                                                                                                                 | Stop or defer when                                                                                                                                                  |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A. Read-only inspection      | Select one idle port by registered identity. Match AxeOS, model, installed digest, running slot and saved settings privately. Confirm pause, zero hashrate, mining on boot disabled, healthy fan and sensors. Check both boards independently.                 | Identity is ambiguous, a serial client is active, firmware or settings drifted, a guard is active, or cooling or display is abnormal.                               |
| B. Image review              | Match the exact modified source and notices to the reviewed app, ELF, public trust, partition table and signed capabilities. Establish a valid source release or separately reviewed private-source admission. Verify rollback support and recovery materials. | The existing source verifier rejects the private archive, the page still pins the prior image, or actual recovery support is unknown.                               |
| C. Application-only trial    | After explicit approval, update Gamma alone using the registered USB workflow. Require inactive-slot readback before advancing one boot selector. Confirm boot, image, identity, settings, display and authenticated relay.                                    | Any selection, readback, activation or post-boot check fails. Do not retry automatically. Keep Ultra on the prior version until Gamma and its recovery checks pass. |
| D. Private service rehearsal | Prove separated ordinary and Gate routes, signed offer and job agreement, fresh disposable accounts, a local mailbox and safe hardware limits. Complete full signup work, native serial selection, two independent pairings and dedicated renewal.             | A fixture can credit the real account, a scaled CPU endpoint is reachable by a board, or an existing owner binding might be replaced.                               |
| E. Recovery and closure      | Verify local restoration, both monitored devices, service incidents, receipt counts and rollback limits. Return both boards to the agreed paused state. Close ingress, withdraw temporary DNS and confirm compute stopped.                                     | Any outstanding action, receipt, notification, revocation or restored device state is uncertain. Reconcile before retry.                                            |

### A. Inspect without changing state

Use the [USB workflow at the published infrastructure revision](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/3c2c29573fe094cc186d9a3f5d43d815a7c19e60/scripts/usb-update/README.md). The operator may inspect private USB metadata and read AxeOS in the supervised window. Do not enter ROM or read flash in this phase. Live partition verification belongs to a separately authorized update. Never infer the running slot from a past observation.

The previous [lapse](evidence/2026-12-27-running-lapse.json) and [relay](evidence/2026-12-27-physical-relay-outage.json) sessions ended paused. Recheck the previously elevated idle supply readings and all configured safety limits before any load. Review the Ultra’s latest display, I²C and watchdog history before involving it. Stop on a new fault. Preserve the current account, both pairings, the two existing receipts and the recorded expiry.

### B. Distinguish the three images

| Image                                            | Evidence                                                                                                                                                                                                                                   | Permitted use at this checkpoint                                                                                                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Historical dual-board build `a3dcac6c`           | [Pinned baseline](evidence/m4-candidate.json) and [physical renewals](evidence/2026-12-27-earned-renewals.json)                                                                                                                            | Compare with installed firmware and prepare recovery. Confirm actual slot and digest live.                                            |
| Unprovisioned system-font export from `246331da` | [Software rehearsal](evidence/2026-12-28-m4-private.json)                                                                                                                                                                                  | Font and UI checks only. It lacks Gate provisioning and a relay.                                                                      |
| Private system-font build `4b9a32b1`             | [Exact offline source, tree and artifact hashes](evidence/2026-12-28-m4-hardware-preflight.json) derived using [firmware tooling](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/75de27362eb39b54d385890f1ebb76d50c9390e9) | Offline review only. The source archive reproduces the private commit. Its local source URI fails the current source URL requirement. |

The last build is 3,020,432 bytes and fits each archived 4 MiB OTA slot with 1,173,872 bytes to spare. Both simulated boot directions selected the inactive slot and returned to the prior valid slot after an abort. The bootloader bytes differ. Do not install that bootloader or overwrite factory recovery, NVS or the partition table. Do not reuse the public tooling commit as the identity of the modified source tree.

The candidate contains the same two signed capabilities, trust file and regtest relay hostname as the accepted archive. The cached issuer matched. A candidate-specific **offline** browser configuration matched the new ELF. Both swapped board revisions and an incorrect signer were refused. At the supervised window, recheck the live lease issuer and deployed page against the approved image before any work. The existing hardware profile rejects this candidate by design. Do not edit the old pins to make the check pass.

### C. Limit a future update to one board

Allow 30–45 minutes per board including cooldown and recovery checks. Before changing flash, verify a compatible recovery path for that exact board and secure an owner-approved source and app digest. Use the normal USB application updater, preserve its safeguards and keep the Wi-Fi update lock enabled. Do not issue a second flash if activation is ambiguous. A visually healthy screen alone cannot confirm activation.

For the system-font trial, check the local display label at startup, the AxeOS interface, readability, missing glyphs, display refresh, fan control, reset history and a fresh authenticated sample. Verify return from a supervised reboot before scheduling the second board. Retain the previous known-good slot until the trial has been accepted.

### D. Keep signup and existing-owner work separate

Schedule a separate private window. Check current budget coverage, automatic stop timer, fresh regtest tip, certificates, release inventory and closed inbound rules before allowing any route. Verify the controlled test endpoint independently. The current reject-all profile cannot earn a signup. The dedicated M3 renewal profile serves a different action. Neither substitutes for a reviewed M4 signup path. First repeat the non-paying software controls on the selected release.

- **Existing boards.** Use the current pilot only for read-only monitoring and explicitly scoped controls. Do not pair either board to a disposable owner, revoke it, move the pilot clock or apply a test renewal to the real term.
- **Fresh owner.** Use a disposable account, independent management state, local mail and a pair of authorized unpaired devices. Avoid routing existing devices to a receiver that would return an unpaired or revoked response. A simulated pair can rehearse the sequence, but cannot close physical enrollment.
- **Signup.** Require fresh explicit consent, two distinct test destinations and the 97.9% / 2.1% split with no additional fee. Require 2^44 expected hashes, one successful redemption, refusal on replay, zero email before redemption, one recipient, verification and passkey enrollment. Do not count synthetic completion as full physical work.
- **Pairing and renewal.** Use the native browser chooser and separate device proofs, then verify both reporters independently. Require fresh passkey confirmation and 2^46 expected hashes for a dedicated renewal. Confirm a single 30-day term and one receipt for both devices. Preserve unused time. Never treat a work lease as service time.

For the later outage and rollback drills, follow the [recovery matrix](m4-hosted-pilot-plan.md#4-prove-recovery-before-inviting-anyone). Use disposable copies for destructive tests. Retain only redacted timings, software revisions, outcomes and clearly distinguished hardware observations. Cellular, mainnet and external admission remain deferred.
