# Supervised Gamma 601 and Ultra 205 acceptance

[Roadmap](../ROADMAP.md) · [Tested revisions and evidence](compatibility.md#private-staging-candidate)

**Status — planned.** Start with the Gamma alone. Qualify the Ultra separately, then use both for remote monitoring. Hold mainnet for a separate decision. A software pass, a simulated device and an older hardware run each have a different scope.

## What the owner should prepare

- [ ] Reserve 45–60 minutes for the Gamma, 45–60 minutes for the Ultra and 30–45 minutes for the fleet. These are estimates after software preparation. Separate days are fine.
- [ ] Label the boards by model. Have each board's known-good 5 V supply, working fan and heatsink, and a USB-C data cable. One cable can be moved between boards. Both need independent power for the fleet test. Check the [Gamma](https://github.com/bitaxeorg/bitaxeGamma) and [Ultra](https://github.com/bitaxeorg/bitaxeUltra) power and cooling guidance.
- [ ] Have the Mac Studio, desktop Chrome, access to local AxeOS, [2.4 GHz Wi-Fi](https://documentation.espressif.com/esp32-s3_datasheet_en.pdf), and a phone with cellular data. Keep the phone's Wi-Fi off for the remote test. Arrange a passkey usable from both devices. Check cross-device login before taking the Mac offline.
- [ ] Current development boards do not need configuration or flash backups. Confirm a known-good recovery image is available. Use isolated test pool settings for the rehearsal. Keep any existing pool credentials private.
- [ ] Keep owner signing tools available locally if already set up. If they are missing, arrange a separate trust setup. Keep private keys, Wi-Fi credentials, wallet material, login codes and device identifiers out of chat and Git.
- [ ] Close serial monitors and other tabs using the miner. An already connected board can stay connected. Open the serial port only during its supervised session. Do not pre-flash, reset, erase storage, redirect mining or revoke an existing pairing.

## Preflight before booking hardware time

The engineering owner records a pass or blocker for each item. The staging account is sufficient for the delegated zone. Refresh its local CLI login if needed. Keep mainnet offline.

- [ ] Pin the [firmware](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/blob/2b43b3897df0148eb119d4ca836c17a270ed15b2/docs/project/monitoring-relay.md), Gate, pool, management and infrastructure revisions. Run `just status`, `just doctor` and `just compatibility`. Record a clean build and test receipts for the actual candidate.
- [ ] Replace the [CPU-only page configuration](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/ba11f0caf86122ccf412f7b24202b88f9b183f15/scripts/staging/regtest-gate) with a hardware-capable configuration. Verify the browser accepts the intended source commit and ELF digest. Match the deployment's Work Lease signer, owner trust, signed board capabilities, update trust and relay hostname. The archived public-reference image and isolated test issuer do not match. Do not flash that combination.
- [ ] Qualify a bounded hardware test profile with a simulator first. The [software pool](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/ba11f0caf86122ccf412f7b24202b88f9b183f15/scripts/staging/pool) scales difficulty for a CPU. Keep ASICs off that listener. Verify the target, submission rate, accepted credit and resulting job rate are appropriate. If regtest would produce excessive blocks, use a controlled TLS test pool for transport and restoration only. Leave genuine work acceptance open. Never count synthetic credit toward a board pass.
- [ ] Start only the isolated test environment. Verify DNS, clocks, TLS, WSS, private callback isolation and the remaining four-hour regtest window. Check wrong-host and expired certificate rejection, interrupted connections and clock recovery with controlled fixtures. Keep an independent stop control and sanitized observations of each stage.
- [ ] Arrange simultaneous restricted access for the miner network and the remote viewer. The current operator helper replaces the previous address. Use a second narrowly scoped HTTPS rule or private access independent of the Mac. Keep Stratum restricted to the miner network. Test both paths before disconnecting the Mac.
- [ ] Prepare a disposable account with no devices and a second isolated account for access checks. Verify the local test mailbox. Live SES delivery needs separate authorization and configuration. A verified identity alone does not enable it. Use fixtures for temperature and storage failures.
- [ ] Before any write, identify the selected board and serial port privately. Verify a board-compatible recovery image, digest, restore procedure and identity preservation. Review the proposed change and get the owner's go-ahead for that board. Without recovery evidence, end at read-only inspection.

## Sessions 1 and 2 — one board at a time

Run the following sequence twice. A shared failure pauses both runs. A board-specific issue blocks only that board and the combined fleet test.

1. **Baseline.** Confirm model, image, boot state, pool settings, fan, temperatures, local controls and screen. For the Ultra, visually inspect the display at idle, ramp, steady work and restoration. An earlier [Ultra run](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/blob/2b43b3897df0148eb119d4ca836c17a270ed15b2/docs/project/gate-integration-evidence.md) logged four failed display writes. Correlate any flicker, freeze or blank screen with new errors.
1. **Candidate.** Confirm the approved image and successful boot without configuration or identity loss. Before enabling hashing, ensure neither ordinary nor fallback settings can send work to mainnet during this rehearsal. Verify clock synchronization, authenticated TLS and no downgrade.
1. **Bounded work.** Agree on a time and work limit first. Show the worker, test network, both test destinations and single 210 bp service charge. Obtain consent. Check the actual job, accepted shares, target-based progress, renewal, one redemption and refused replay. If the time limit arrives first, cancel and record incomplete.
1. **Interruption.** In separate short attempts, cancel explicitly and interrupt USB data while keeping board power connected. Verify lease expiry, cessation of redirected work and restoration of the prior test state, including paused behavior. Compare the agreed test settings from the start of this attempt. Do not infer restoration from a browser message alone.
1. **Pair.** End the Gate session and release serial ownership. With a fresh passkey check and local USB possession proof, pair this board. Disconnect USB, confirm authenticated WSS telemetry, then check persistence after an agreed restart. Compare matching samples with AxeOS and check free memory, task margins and heartbeat timing during concurrent TLS and WSS.

**Stop immediately** for an unexpected board, job, network, fee or destination, loss of supervision, unsafe readings, cooling failure, reset loop, authentication bypass or failed restoration. Cancel work, isolate the affected path and verify the miner locally. Use the agreed recovery procedure if needed. Investigate any recurring Ultra display fault before accepting the board. Never provoke overheating or disable safeguards.

## Session 3 — remote fleet

- [ ] Verify both miners in the same account. Unplug USB and close the enrollment browser. Prove cellular access with the Mac offline and a stop control still available. Compare fresh timestamps, state, hashrate, share counters, temperature, power and fan readings with local observations.
- [ ] Interrupt only one relay. Expect stale state after 45 seconds and one offline incident after five minutes. Verify the other miner and ordinary local mining continue. Reconnect and confirm recovery. Record in-app, test outbox and actual email delivery separately.
- [ ] Check the second account cannot view, export or revoke the first account's devices. Export synthetic history before testing deletion.
- [ ] Use a disposable identity for destructive revocation unless the owner explicitly approves retiring a physical pairing. The [pilot](https://github.com/bright-builds-llc/bitaxe-worker-management/blob/4bcfc35da977d067bf91752bfba336465bb9a190/README.md#device-pairing-and-monitoring) deletes history and cannot re-pair a revoked identity. Local unpair leaves the server grant intact. Report physical revocation as deferred if skipped.
- [ ] Restore each board's agreed state. Close temporary access, withdraw dynamic records, stop test compute and confirm shutdown. Leave live mining disabled until the owner explicitly selects and approves the intended configuration.

## Separate mainnet decision

Only schedule after reviewing the board results. Provision and sync the isolated node in a separately approved window. Verify chain, current tip, hardware-appropriate difficulty, distinct live trust and payout destinations, donations off, and no test fixtures. A different relay hostname requires its own matched image and pairing.

Confirm the two public payout destinations privately, one 97.9% / 2.1% direct split including fees, the exact time and work limits, stop operator and recovery plan. Obtain explicit consent before live work. Check the actual job, genuine credit, redemption, replay refusal and restoration. A block discovery is unnecessary. Report a timeout as incomplete.

## Evidence to retain

Keep separate rows for Gamma, Ultra, fleet and mainnet. Record UTC window, public revisions and image digests, test or live network, authorized limits, actual duration, credited work, rejected events, restoration time, alert results, anomalies and final state. Mark each check passed, failed, blocked or deferred. Keep raw logs and private identifiers outside the public record.
