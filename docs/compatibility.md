# Compatibility record

[Home](../README.md) · [Architecture](../ARCHITECTURE.md) · [Roadmap](../ROADMAP.md) · [Cross-repository work](../ORCHESTRATION.md)

## Private AWS pool statistics

**December 30 UTC · [Replay and live delivery evidence](evidence/2026-12-30-private-pool-delivery.json).** The [infrastructure rehearsal](https://github.com/bright-builds-llc/bitaxe-infrastructure/commit/345069e39bec25865ea03b4082f016625d13b440) and [browser proof](https://github.com/bright-builds-llc/degen-pool-web/commit/b5e031c41690062ae4dc6ce0711618009f039df1) used two disposable Ohio stacks with separate IAM-only Lambda functions for collection and reading, with private S3 storage. The collector used the [ordinary statistics modules](https://github.com/bright-builds-llc/hydrapool/tree/4e83500b3183c152a36261df066cd82e71659b14/scripts/stats) and a SQLite checkpoint. The reader received a single publication containing all five dashboard projections. Anonymous S3 reads, reader writes and reader checkpoint access failed. No Lambda URL or event source mapping was configured.

1. **Replay.** The collector reconstructed the preceding 31-sample [retarget capture](#ordinary-retarget-and-dashboard) at its observation times. The policy denied the update carrying the second acceptance. A new invocation recovered the complete series from SQLite with no missing inputs resent.
1. **Live input.** A new isolated local Core and Hydrapool session supplied 34 observations over 495.002 seconds. A bridge validated the process and forwarded only six timestamp and counter fields. The AWS adapter replaced the process identifier. Hydrapool confirmed blocks 133 and 134 across an automatic change from difficulty 2 to 1. Both arrived during 22 consecutive denied publication writes. The checkpoint reached two shares and three assigned units. The prior publication remained byte-identical throughout the outage.
1. **Recovery.** After publication resumed, both runs returned all five files byte for byte against their local sources. Operator-side Chrome loaded the recovered files through loopback and verified Overview, Ambient, Activity and four time ranges at 1,366 and 390 pixels. A separate accelerated seven-day replay covered 40,321 observations per run at 15-second cadence.

The first live policy change did not immediately stop writes by the running function. A separate S3 write was denied before the collector observed denial. We refreshed the temporary collector configuration and required an actual denied write before the first qualifying share. The runner now includes a refresh on both transitions. The follow-up below exercised both automatic refreshes.

Both stacks reached deletion completion. No rehearsal functions, buckets, roles or log groups remained. The pilot hosts stayed stopped and production stayed synthetic.

## Automated suspension and continuous delivery

**December 30 UTC · [Two further private AWS runs](evidence/2026-12-30-pool-endurance.json).** The same pinned local Core, Hydrapool and SQLite collector supplied real regtest observations to private Ohio Lambda functions and S3. The record includes source revisions and file digests for the local endurance runner and browser checks.

1. **Automated suspension.** After four successful publications, the committed runner refreshed the temporary collector configuration. The next 48 publication writes were denied, including both accepted shares. The checkpoint advanced from zero to three units of work. The reader returned the same last good publication before and after the two blocks. Automatic resume recovered all 52 observations without resending any rows. All five files matched the local collector.
1. **Continuous delivery.** A fresh stack received 241 observations at intervals of 14.998 to 15.002 seconds. Verified reads spanned 3,602.132 seconds, with a maximum gap of 15.622 seconds. Every generation matched all five local files byte for byte. The worker stopped after blocks 133 and 134 across the change from difficulty 2 to 1. Core, Hydrapool, both collectors and the reader continued through the quiet period.
1. **Dashboard.** The five-minute rate returned to zero after 12 minutes. The first complete hour showed two shares and 3.579 MH/s from three assigned units over 3,600.012 seconds. The first baseline was 12 milliseconds outside the one-hour chart, leaving 240 points in that range. Independent checks reproduced both rolling estimates and all four history ranges. Chrome verified Overview, Ambient and Activity on loopback at 1,366 and 390 pixels.

Both temporary stacks were deleted. Anonymous requests returned 403, both pilot instances remained stopped and the public dashboard stayed synthetic. The next run moved the ordinary source to an isolated Linux host.

## Private mainnet node sync

**30 December 2026 UTC · [Private node measurements](evidence/2026-12-30-private-node-window.json).** The [node-only workflow](https://github.com/bright-builds-llc/bitaxe-infrastructure/tree/fdecddb7afab7a7ee808a76791f6b03419cce9b9/scripts/pool-stats/sync) started Bitcoin Core 31.1 at 19:11:09 UTC. The staging host had no inbound security group rules or public staging DNS record. Core exposed RPC only to loopback with no P2P listener. Hydrapool stayed disabled. Its first status showed zero blocks and zero headers. Preliminary header validation preceded ordinary block download.

The aggregate-only observer recorded 10,294 blocks at 19:14:53 UTC and 232,232 at 19:19:58 UTC. The second reading came from the five-minute systemd timer, with nine outbound peers, 982,343 headers and initial download still active. Both records stayed on the encrypted disk. Verification progress cannot be estimated from block counts alone.

The guest deadline was active for 2 January 2027 at 19:11:09 UTC. Guest shutdown was set to stop the instance. [Completion and disk retention](#mainnet-sync-completion) were later verified. Private mainnet pool qualification is still pending. A 5,761-row offline fixture passed the daily comparison and the previous real regtest hour was rejected as a mainnet input.

On 31 December, unattended package maintenance restarted Core. The process reloaded its offline default and the original relative shutdown timer shifted. We restored the original 2 January cutoff using a UTC calendar timer and re-enabled outbound networking on the already running process. Validation advanced from 812,609 to 812,811 with ten outbound peers. The [launcher](https://github.com/bright-builds-llc/bitaxe-infrastructure/blob/828c57d8ef88e7e3ecd05d83226337030fc3d0ba/scripts/pool-stats/sync/guest) now verifies a fixed deadline before startup.

The [automatic recovery check](evidence/2026-12-31-automatic-sync-resume.json) then restarted only the private Core service. The first RPC probe arrived before Core was ready. A later read confirmed networking was off at block 813,289. A transient timer verified the new invocation and restored outbound networking. By 06:34:08 UTC the node had ten outbound peers, zero inbound peers and 813,383 validated blocks. The journal showed one automatic recovery across multiple checks. The cutoff remained 2 January at 19:11:09 UTC. This covers service restarts within the active boot only.

## Temporary sync acceleration

**31 December 2026 UTC · [Performance evidence](evidence/2026-12-31-sync-performance.json).** After a clean shutdown, the same EC2 instance restarted on r7i.xlarge with its original encrypted gp3 root and an 8,192 MiB Core cache. Public staging DNS, inbound rules and mining settings remained unchanged. The original stop was verified at 2 January 2027, 19:11:09 UTC. The new boot has a separate observation series, recovery timer and early completion check.

| Measurement                             |   m7i.large |  r7i.xlarge |
| --------------------------------------- | ----------: | ----------: |
| Core database cache                     |       1 GiB |       8 GiB |
| Verification percentage points per hour |        2.28 |        8.40 |
| Blocks validated per hour               |       9,466 |      40,566 |
| Mean EBS reads                          | 66.92 MiB/s |  3.46 MiB/s |
| Mean EBS writes                         | 11.87 MiB/s | 49.36 MiB/s |
| Network traffic in                      |  4.55 MiB/s | 19.89 MiB/s |

Core's observed verification rate increased 3.68 times across successive chain segments. The baseline covered 32 minutes 44 seconds and the new window covered 30 minutes 23 seconds. One RPC timeout left a ten-minute gap between samples. The rate includes that elapsed time. The EBS and network figures use two full 30-minute CloudWatch windows. The changes to CPU, memory and cache occurred together, and different blocks require different amounts of work.

The host is configured to stop after two healthy tip checks about five minutes apart. The first observed incomplete checks correctly left it running. A temporary AWS event rule and restricted function are configured to restore m7i.large after a matching guest shutdown, without starting it. Permission dry run, event matching and offline tests passed. The separate [completion check](#mainnet-sync-completion) verified the final result.

## Mainnet sync completion

**31 December 2026 UTC · [Completion evidence](evidence/2026-12-31-sync-complete.json).** Bitcoin Core passed its two tip checks at 12:48:36 and 12:53:37 UTC. The recorded final observation showed 982,460 validated blocks and matching headers, verification progress of 1.0, ten outbound peers and 127.1 GiB free. The checks were 301 seconds apart. The second check was 17 hours 42 minutes after the original start, about 54 hours ahead of the scheduled stop.

The EC2 state showed an operating-system shutdown. CloudTrail confirmed that the temporary automation restored the stopped instance to m7i.large at 12:54:19 UTC. Read-only checks matched the original 200 GiB encrypted gp3 volume to the same host. CloudFormation reported deletion of the return rule, function, invocation permission and role. The node is parked. The final sanitized record excludes the block hash. Compare a fresh tip with an independent reference at the next authorized boot.

## Offline ordinary day

The published [day recorders](https://github.com/bright-builds-llc/bitaxe-infrastructure/tree/4f1e592bc21df8b4519cae4f4da512329c36bcda/scripts/pool-stats/day) and [dashboard](https://github.com/bright-builds-llc/degen-pool-web/blob/4d4802ee78ca1dc3b216b602c37380269489a4bf/ORDINARY.md) match the file hashes in the offline evidence. The earlier recovery and acceleration records retain the hashes from their individual trials. The infrastructure release includes subsequent changes to the launcher, documentation and CI.

**31 December 2026 UTC · [Offline evidence and source hashes](evidence/2026-12-31-offline-day.json).** A simulated day exercised the pinned export reader, SQLite store and one signed loopback read per generation. Across 5,763 observations, the independent reader matched every host digest and all six source fields. Recalculated five-minute and hourly estimates and share counts agreed. The database was closed and reopened halfway through. The fixture credited 2,058 synthetic shares and 8,780,800 assigned units. Unauthenticated, expired and invalid requests failed.

The final 241-sample view passed Chrome at 1,366 and 390 pixels with a visible fixture label. Checks included both display modes, all four histories, Activity, both CSV groupings, stale data, lost access, wrong-network refusal and recovery. The live comparison command rejected the marked fixture. Only the two intended private builds included the bundle endpoint across 12 build combinations.

Both private day journals matched their append logs. A separate real-time control used two independent polling loops and synthetic source data. The viewer started 2.3 seconds later. Both sides observed the same five updates over one minute. Cancellation preserved owner-only partial logs and produced no completed journals.

No cloud service was started and no data was published. Elapsed source time and request delays for the day were simulated. This run does not establish live routing, deployed authentication, uptime, throughput or mainnet readiness.

## Ordinary production source checks

**30 December 2026 UTC · [Qualification evidence and revisions](evidence/2026-12-30-source-qualification.json).** Two clean, networkless Linux regtests used the pinned Hydrapool and Core binaries in the [source qualification workflow](https://github.com/bright-builds-llc/bitaxe-infrastructure/tree/828c57d8ef88e7e3ecd05d83226337030fc3d0ba/scripts/pool-stats/qualification). The first checked ownership of the four required loopback listeners and the test template's additional peer port. The closed layout disabled that peer listener. Each run observed two consecutive fresh exports, verified difficulty assignments of 512, 4,096 and 8,192, and rejected three low shares with no credited work. The checks refused an unexpected direct client and the extra staging-style listener pair. They passed again after removal of those controls. No Gate service ran.

The solo profile cannot rely on Hydrapool's share-chain wait to establish Bitcoin Core readiness. The isolated startup with that wait enabled timed out. A separate read-only check of the AWS node correctly withheld readiness during initial download. The node-only window also had legacy staging listeners and no local hash-block notification. Confirm an independently sourced tip and a dedicated topology before activating any private candidate. No real mainnet pool, approved payout configuration, production traffic or full-day qualification was tested.

The observer missed one five-minute sample during a Core RPC timeout. Core did not restart. The updated probe retries a failed read once and the forecast flags gaps in recent history. Both five-minute sampling and the original stop timer remained active after the change.

## Hosted ordinary pool and authenticated CloudFront

**December 30 UTC · [Private AWS measurements and revisions](evidence/2026-12-30-hosted-ordinary.json).** One disposable Ohio host ran Bitcoin Core 31.1, the pinned Hydrapool build, a strict CPU worker and the SQLite collector. There were no inbound security group rules. The pool ran in a separate network namespace with only loopback. It received no Gate traffic or AWS credentials. The publisher outside the namespace uploaded one allowlisted JSON object containing the live series and four histories. Production stayed synthetic.

1. **Access.** CloudFront signed cookies protected the entire test distribution. A valid viewer read the site and statistics. Anonymous, expired and invalid signatures received 403, including after warming the cache. Direct S3 reads failed. Even a signed viewer could not read operator inputs or private status. Removing cookies from one browser produced a real 403, an unavailable notice and the retained counters. Restoring access returned a newer reading from the same process.
1. **Recovery.** A temporary S3 policy denied only publication. Both blocks arrived during 41 consecutive denials across a difficulty change from 2 to 1. The collector restarted against its existing database while the policy was still active. The edge retained its last good generation and displayed delayed data. After resumption all 43 observations and five projections matched the independent reconstruction.
1. **Endurance.** A fresh pool sent 243 observations over 3,630 seconds. Signed reads spanned 3,632.121 seconds. Every bundle matched its host receipt, including through the two accepted blocks and subsequent idle period. The maximum time from source observation to first signed read was 8.921 seconds. The final hour showed two shares and 3.579 MH/s. The idle five-minute rate was zero. Chrome verified Overview, Ambient, Activity and all ranges at 1,366 and 390 pixels, live and archived.
1. **Storage.** A separate accelerated fixture on encrypted gp3 inserted 40,561 observations covering seven days plus one hour. Exactly 40,321 rows remained including both endpoints. SQLite integrity and reopen checks passed. Across 241 measured updates with all projections, the 95th percentile was 11 ms and the maximum was 14 ms. This measures aggregate storage at 15-second cadence. It does not establish miner capacity or seven days of uptime.

**Corrections and limits.** A filesystem interface check saw the parent network. Netlink verified actual loopback isolation. A warm S3 connection continued publishing after a fresh write was denied. The publisher now opens a fresh connection before publication. The first Linux worker stopped near its deadline. The retry used a Nettle platform adapter checked against OpenSSL with the same worker source, targets and deadlines. The operator used temporary Systems Manager access to restart the harness on the same host. The successful sessions ran after removal of those permissions. The recovery comparison checks serialized JSON because SQLite rows use a different JavaScript prototype.

After the checks, the operator deleted both stacks and verified termination of the host, deletion of its encrypted volume, and removal of the bucket, access policies, distribution and signing resources. Both pilot hosts remained stopped. Mainnet startup, a full day of matching mainnet observations, production monitoring, public rollback and public mining admission remain separate decisions or tests.

## Ordinary retarget and dashboard

**December 30 UTC · [Accepted work across an automatic adjustment](evidence/2026-12-30-retarget.json).** A single CPU worker connected directly to Hydrapool on isolated Bitcoin Core 31.1 regtest. The solo split was 210 basis points. Start and maximum difficulty were 2, minimum 1. Scaling and the difficulty bypass were disabled. One rejected submission started the timer without earning credit. The harness held the first valid solution until the adjustment interval elapsed. The pool accepted the block at difficulty 2, then sent `mining.set_difficulty` for 1 after 242 seconds. The same connection submitted a second valid block on a fresh job. Both headers matched Core's tip at heights 133 and 134.

| Observation                | Accepted shares | Cumulative assigned difficulty |
| -------------------------- | --------------- | ------------------------------ |
| After the negative control | 0               | 0                              |
| Block 133                  | 1               | 2                              |
| Block 134                  | 2               | 3                              |

The [retarget harness](https://github.com/bright-builds-llc/hydrapool/commit/4e83500b3183c152a36261df066cd82e71659b14) and [private ordinary reader](https://github.com/bright-builds-llc/degen-pool-web/commit/a1fd1e763365f099174252cafd44877f815ae0b1) used the collector's version 3 live snapshot and version 2 history. Chrome showed the separate work increments of 2 and 1. The final five-minute estimate used three assigned units over 300 seconds, or 42.95 MH/s. The best achieved difficulty was 4. The first response was deliberately paced, so the estimate is not a throughput benchmark. The saved capture passed desktop and mobile checks for Overview, Ambient, Activity and one-hour history.

This covers a downward adjustment on regtest. No mainnet service, physical device, public statistics switch or hosted collector participated.

## Ordinary pool difficulty and statistics

**December 30 UTC · [Private variable-difficulty source check](evidence/2026-12-30-ordinary-statistics.json).** The [Hydrapool build](https://github.com/bright-builds-llc/hydrapool/commit/752456b0a8705d9d75e9797ead75d282b2971993) exported a strict solo regtest source after environment overrides. The file configured a maximum of 16,384. The override capped it at 8,192. Three successive Stratum clients received difficulties of 512, 4,096 and 8,192. All three low shares were refused. The next private export and the one-shot collector showed zero accepted work. The fixed payout and scaled controls also passed.

A separate metrics-actor test supplied accepted difficulties 32 and 1,024 and a rejected share. The shared Rust and Node fixture recorded two acceptances, 1,056 units of assigned difficulty and best achieved difficulty 8,192. The collector used 1,056 for the five-minute rate. This checks the accounting interface. A live retarget with accepted shares on both sides, ordinary traffic isolation and the public reader still need qualification. Mainnet was tested only as an offline configuration and data label.

## Degen Pool persistent history

**December 29–30 UTC · [Local collector restart passed](evidence/2026-12-30-hydrapool-history.json).** A separate Node collector stored only aggregate counters in SQLite. The same strict single-worker setup as the [first proof](#degen-pool-local-statistics) confirmed block 133. Chrome verified the 38.95 MH/s startup estimate. Ambient then displayed a complete five-minute estimate of 14.27 MH/s. The worker stayed connected and confirmed block 134 while the collector process was stopped. A new process reopened the same database. The web view retained the earlier measurements and restarted with two accepted shares and no rate across the 542.713-second gap.

The [collector](https://github.com/bright-builds-llc/hydrapool/commit/a9def8d6acc9066f1e5ea991f7607fffd83bc3af) and [dashboard](https://github.com/bright-builds-llc/degen-pool-web/commit/c34851da57c0202b4e1d5801183d31dba693d5ce) revisions include the final archive refinements. The store included 124 observations from earlier private trials and 165 new ones. The saved viewer passed all four ranges in Overview and Ambient at 1,366, 390 and 320 pixels. A separate accelerated replay used 302,401 synthetic samples at two-second intervals and verified the one-hour trend and all four historical views after a database reopen. The rehearsal did not run for a week or publish test data to the public site.

## Degen Pool local statistics

**December 29 UTC · [Private dashboard proof](hydrapool-dashboard-plan.md).** The local web build read an isolated Hydrapool instance backed by pruned Bitcoin Core 31.1 on macOS arm64. One CPU worker used a single ordinary Stratum connection, a 210-basis-point solo profile and fixed difficulty one. Scaling and the difficulty bypass were both off. No Gate, account, physical board, production pool or AWS service participated.

The negative control was rejected with both accepted counters still at zero. The next share raised the count and assigned difficulty sum to one and confirmed regtest block 133. The browser showed 44.21 MH/s after 97.150 seconds of observation, consistent with 2³² expected hashes divided by the elapsed time. This is a noisy startup estimate. The best observed share difficulty was four.

Stopping the local collector left the last reading visible with a delayed warning. Core confirmed block 134 during that interruption. After a 197.265-second gap the next sample showed two accepted shares and two units of assigned difficulty. The dashboard began a new observation window. The [source and configuration record](evidence/2026-12-29-hydrapool-dashboard.json) identifies the tested edits and the published [Hydrapool harness](https://github.com/bright-builds-llc/hydrapool/commit/393485c176a7eb718cb8d2aa17ace929a201135e) and [web client](https://github.com/bright-builds-llc/degen-pool-web/commit/601682349495304b71a4e5ff8fcdb69797454d4f).

A fresh automated run repeated both confirmations and the outage. Chrome matched 30.50 MH/s to the first accepted difficulty unit over 140.809 seconds. After observing a misleading filled area for one reading, we changed the chart to draw only the measured point. Replaying the captured counters at 390 and 1,366 pixels verified single-point, multiple-point and recovery behavior. Both runs shut down.

This proves the local data path and collector independence. It does not demonstrate long-term retention, production capacity or a public mainnet pool.

## Closed M4 deployment

**December 29 UTC · [Closed host cutover and rollback passed](m4-work-only-preflight.md#closed-deployment-and-rollback).** The first probe exposed a single-use connection hazard. The corrected rehearsal preserved all work and account counters at zero, restored the paired routes and left staging parked. See the [redacted measurements](evidence/2026-12-29-m4-closed-deployment.json). The Ultra Wave observation remains unresolved. Neither miner was accessed.

## Gamma work-only preflight

**December 29 UTC · [Four software prerequisites tested](m4-work-only-preflight.md).** A simulated serial device using the heartbeat profile received separate signed signup and renewal jobs over encrypted Stratum in private Ohio regtest. Each job ran at difficulty 512, renewed once and was canceled with zero work credited. A separate synthetic signup supplied the temporary account. The trial passed backup login, route isolation and pool continuity checks. No miner participated. See the [source and test record](evidence/2026-12-29-m4-prerequisites.json).

## M4 private software rehearsal

**December 29 UTC · [Six isolated AWS regtest scenarios passed](m4-software-rehearsal.md).** The [candidate evidence](evidence/2026-12-29-m4-software.json) records per-file hashes, two-owner isolation, one extension after a dropped reply, no extension after an interrupted job, and four-store restoration after removing the disposable originals. Two ordinary clients stayed connected across Gate downtime and across a separate rollback of the receipt handler. All 128 management tests passed on Linux.

This exercise used simulated serial workers, a local mailbox and virtual passkeys. Completed actions used explicit synthetic threshold events. The earlier physical results below remain separate. No existing pairing, firmware or pilot deployment was selected for upgrade.

## M4 Ultra live acceptance

**December 29 UTC · [Reconnection, bounded work and USB-free cold recovery passed](evidence/2026-12-29-m4-ultra-live.json).** The Ultra 205 authenticated with its existing pairing on heartbeat build `3ad35c65`. The Gamma 601 remained idle on that same image. Both reported advancing sequences before Gate started.

The Ultra received a difficulty-4096 job and one signed extension. Cancellation was requested 35.720 seconds after Start. The device confirmed restoration at 55.738 seconds and the pause flag at 70.890 seconds. Peak reported temperature was 43 °C and peak local hashrate was 492.05 GH/s. The reject-all profile produced zero accepted events, zero service credit and no pass. Each board supplied 15 fleet readings, including two during confirmed work. The longest gaps were 10.276 seconds on the Ultra and 10.111 seconds on the Gamma.

The operator closed the mining port before the owner unplugged the Ultra’s USB cable and cycled its power. The Ultra reported a power-on reset and reauthenticated at sequence one. Its first post-boot sample reported 14 seconds of uptime. The 38.690-second interval between stored samples includes shutdown and startup. The Gamma stayed online throughout. The owner separately confirmed that the Ultra’s fan restarted, the pause bars were visible and Wave moved normally.

Both boards finished paused with their original pairings. The account still had two renewal receipts, unchanged expiry and no new incident. The host returned to normal service before shutdown. The [earlier Gamma test](#m4-gamma-live-acceptance) used a different firmware image. It does not establish Gamma work or cold recovery on the shared heartbeat build.

## Ultra heartbeat admission

**December 29 UTC · [Read-only checks and closed Ultra preview passed](evidence/2026-12-29-ultra-admission.json).** Both registered boards matched the same private heartbeat application `3ad35c65` in `ota_0`. No flash, reset or settings change was necessary. The Ultra stayed paused over seven readings. Its fan ran at 3,185–3,193 RPM. It reported 5.463–5.471 V at idle, without an independent meter reading. The owner separately confirmed visible pause bars, normal Wave motion and a spinning fan.

Both devices reported Wave with Automatic refresh. The Ultra reported Normal speed and the Gamma Fast. These are current API observations. The style recorded at the original alignment was different on the Gamma. The [Wave-default change](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/d4b3e5d1cd7dca2434b7139f2c340f304db4b658) affects unset preferences.

The private `m4-ultra` page matched the live signer and application and offered only the Ultra. The host served the reject-all preview over loopback HTTPS, with no public ingress or DNS. The service returned to normal and the host was parked. The [subsequent live Ultra session](#m4-ultra-live-acceptance) covered telemetry, work under load and cold recovery.

## Shared display heartbeat

**December 29 UTC · [Gamma 601 and Ultra 205 now run the same application](evidence/2026-12-29-heartbeat-alignment.json).** The [firmware source](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/7153d268c0a4e8ad14f19bb936c20eb558127bb6) matches the tree used for the private system-font export. The installed application has its own offline source revision and isolated regtest inputs. Both boards stayed paused, retained their pairings at startup and served the expected AxeOS assets. At alignment time the Gamma kept Barred spiral galaxy and the Ultra kept Wave, both on Automatic and Normal.

The [initial trial](evidence/2026-12-28-heartbeat-usb.json) exposed missing pause bars on both OLEDs. A rendered-pixel test reproduced the contrast problem. The owner confirmed the fix after reboot. Both boards accepted [seven animations and Off](evidence/2026-12-29-heartbeat-galaxy.json). The owner confirmed the [thinner galaxy arms on Gamma](evidence/2026-12-29-gamma-galaxy-arms.json) before the Ultra update.

The [USB updater](https://github.com/bright-builds-llc/bitaxe-infrastructure/tree/218475b4425a363e52c919044da42b600a29a62b/scripts/usb-update) verified the inactive application before selecting it. Both miners now use `ota_0`, with the previous build in `ota_1`. No rollback was exercised. Automatic targets 30 FPS on these panels. Actual frame rate was not measured. The [subsequent closed preview](#ultra-heartbeat-admission) and [live tests](#m4-ultra-live-acceptance) covered the Ultra.

## M4 Gamma live acceptance

**December 28 UTC · [Telemetry, bounded work and cold recovery passed](evidence/2026-12-28-m4-gamma-live.json).** The Gamma 601 authenticated on its saved pairing with the private system-font build `4b9a32b1` in `ota_0`. This run predates the [shared heartbeat image](#shared-display-heartbeat). That newer image needs its own live test. Both miners had been away for over 24 hours. Their last readings had been cleared, so the operator checked fresh sequences and the original registered identities before starting work.

The Gamma received a difficulty-4096 job, renewed its lease once and requested cancellation 35.708 seconds after Start. The device confirmed restoration at 83.074 seconds and the pause flag at 98.872 seconds. Its local sensor peaked at 45.125 °C. Both miners supplied 17 fleet readings, including three each during confirmed work. The maximum reporting gaps were 10.064 seconds for the Gamma and 10.045 seconds for the idle Ultra. The reject-all session earned no credit, pass or service time.

The operator closed Stratum access before the cold boot. With USB removed, the owner cycled only the Gamma’s supply. The board reported a power-on reset and its first authenticated sample at 12 seconds of uptime. The 39.292-second gap between stored samples includes shutdown and startup. It stayed below the 45-second stale threshold. The Ultra remained online without reconnecting. Both devices finished paused with the same pairings, two receipts and unchanged account expiry. No new incident appeared. The operator closed ingress and parked regtest.

## M4 Gamma USB application trial

**December 28 UTC · [Application update passed](evidence/2026-12-28-m4-gamma-usb.json).** The live regtest issuer and loopback HTTPS preview matched the new Gamma-only profile with public ingress closed. The host was restored and parked before the USB update. No work or renewal was requested. The default profile still selects the earlier firmware.

The registered Gamma started on `ota_1`. After verifying the existing application and partition layout, the updater wrote the 3,020,432-byte application to `ota_0`, verified it in full and changed one inactive boot record. The device marked the trial valid and loaded its saved pairing. The exact digest and paused state matched at 127 and 199 seconds. The served AxeOS assets matched the private build. The owner confirmed readable text and normal cooling. No rollback, panic, watchdog or I²C failure was observed in the startup check.

The Ultra was unchanged. The later [live Gamma checks](#m4-gamma-live-acceptance) covered relay authentication, work under load and cold-boot recovery. See the [M4 runbook](m4-supervised-acceptance.md) for the next window.

## Gamma 601 read-only inspection

**December 28 UTC · [Private source and Gamma inspection](evidence/2026-12-28-m4-gamma-inspection.json).** The private system-font archive matched the published source and inventory hashes. At inspection time the Gamma ran the prior `a3dcac6c` image in `ota_1`. Registry, USB metadata and AxeOS identity agreed. Across seven samples in 31.6 seconds the board stayed paused, reported no work and kept its update window locked. The owner confirmed the display and fan were normal.

The fan ran at 3,670–3,691 RPM and input voltage read 5.445–5.453 V. The elevated idle voltage remains unconfirmed by an independent measurement. The regulator reported 29 °C and the ASIC temperature was unavailable. The retained log had 1,170 relay handshake failures with no matching watchdog, panic, overheating, bus or display fault entries. The regtest host was confirmed parked. A live reconnect remains to be checked in a supervised window.

The subsequent [Gamma application trial](#m4-gamma-usb-application-trial) used the verified private source. The private comparison leaves public-source verification and hardware admission separate.

## M4 private qualification

[December 28 UTC results](m4-qualification.md) cover a clean rebuild of the web assets, the private firmware archive, an AWS inventory collected with ingress closed, a local ordinary-pool outage control and recovery of three PostgreSQL stores with SQLite. The [candidate manifest](evidence/m4-candidate.json) pins the earlier release. The [test record](evidence/2026-12-28-m4-private.json) links the tested files to their published commits. The paired pilot was left parked.

## Running local mining during lapse

**December 27 UTC · [The Gamma 601 resumed local mining automatically](evidence/2026-12-27-running-lapse.json).** Both saved pool slots temporarily targeted a private TLS server on the operator’s Mac. It supplied non-paying jobs and rejected every submission. The operator resumed the Gamma once at the beginning of the test. The Ultra 205 remained paused.

1. The disposable monitoring service authenticated both boards using their registered public keys. After the second Gamma mining reading, a 15-minute jump on the test clock moved its disposable account from grace to lapse. The Gamma kept submitting work.
1. The first Gate connection requested a cooldown. The next established an encrypted difficulty-4096 lease, renewed it once and requested cancellation 35.7 seconds after the start request. No pass or credit resulted.
1. After Gate confirmed restoration, the Mac issued a new difficulty-1024 job on a fresh connection at 15.801 seconds. The Gamma submitted work at 29.159 seconds without another resume command. The operator then paused it and verified zero hashrate before restoring both pool entries.

The service discarded 23 authenticated Gamma readings during lapse. Stored history, latest readings and device notifications stayed unchanged. The Ultra’s separate active test account received 33 readings with a maximum gap of 10.061 seconds. Both miners returned to the pilot with their original pairings. The pilot expiry and two receipts matched the preflight record.

All visible pool settings matched after restoration. The firmware preserved masked passwords through its settings API. Hidden password bytes could not be compared. Only the Gamma exercised a running baseline. The local fixture counted submissions for the assigned jobs without validating proof of work.

## Physical relay outage

**December 27 UTC · [The Gamma 601 recovered without re-pairing](evidence/2026-12-27-physical-relay-outage.json).** A temporary server filter disconnected only the Gamma’s authenticated monitoring socket during encrypted Gate work. The Ultra 205 stayed online across 44 readings with a maximum gap of 10.055 seconds. Both USB cables stayed connected.

The Gamma renewed its lease once. It accepted cancellation during the outage, restored its previous settings and returned to a verified pause at zero hashrate. Gate recorded zero progress and issued no pass. The operator observed normal fans and displays throughout.

The fleet service showed the Gamma as stale, then offline 316.245 seconds after its last sample. The filter released automatically. The next authenticated sample arrived 63.094 seconds after release. The service recorded one offline alert and one recovery and queued both emails locally. Both pairings, two prior receipts and the account expiry were unchanged. The final fleet check showed both devices online before shutdown.

This test started from pause. The [running baseline test](#running-local-mining-during-lapse) separately covered a subscription lapse.

## Subscription lifecycle and recovery

**December 27 UTC · The [local recovery rehearsal](evidence/2026-12-27-m3-lifecycle-recovery.json) passed twice with fresh disposable state.** Each run used two owners, two simulated miners on one account and a controlled management clock. Gate kept its normal deadlines. Each simulated miner contributed 429 verified expected hashes. Separate synthetic events completed the thresholds. Only the [physical sessions](#physical-earned-renewals) demonstrated fully earned renewals.

- **Lapse.** After 30 days of trial and seven days of grace, the service stopped storing telemetry. A separate Chrome test used an existing virtual passkey to sign back in, export retained history and revoke a disposable device. Recovery after losing the sole passkey remains outside this test.
- **Delivery.** Management restarted before applying the first callback and after committing the second. Four attempts produced two receipts. The late renewal started at acceptance and the early renewal preserved the remaining term. Both pairings survived. The other owner saw no devices or receipts.
- **Interruption.** During the second lease, the simulated Ultra lost its monitoring connection for 310 seconds on the service clock. The Gamma kept reporting. The Ultra went offline at five minutes and reauthenticated with its original key. One incident and one recovery were queued locally.
- **Local control.** The firmware emulator restored paused and running baselines for both models after lease expiry and link loss. The later [physical relay test](#physical-relay-outage) covered the interruption during work. The [Gamma running baseline](#running-local-mining-during-lapse) also passed on hardware.

## Physical earned renewals

**December 27 UTC · [Both miners earned a full term](evidence/2026-12-27-earned-renewals.json) on the same pilot account.** Each dedicated session started at zero. The verifier and adapter independently checked the physical ASIC shares against private, non-paying jobs. Gate credited 70,369,817,935,872 expected hashes per session, exceeding the 2^46 requirement by less than one share. No fixture credit, block discovery or payment was involved.

| Worker    | Difficulty | Verified shares | Lease extensions | Longest fleet gap | Account expiry in UTC          |
| --------- | ---------- | --------------- | ---------------- | ----------------- | ------------------------------ |
| Gamma 601 | 512        | 32              | 3                | 10.059 s          | January 26 → February 25, 2027 |
| Ultra 205 | 256        | 64              | 9                | 11.658 s          | February 25 → March 27, 2027   |

Each pass was consumed once after restoration. Both replay attempts returned HTTP 401. Both devices retained their pairings and prior settings and returned to pause. The Ultra was checked before load and after cooldown. Its display remained responsive without new OLED, sensor or watchdog errors.

Two earlier Gamma attempts granted no time. One expired before any lease started. On the next attempt the verifier closed its socket immediately after accepting share 32. The adapter signaled disconnect before its last queued delivery completed. Gate refused that event and credited 31 shares, so the session could not qualify. The corrected verifier seals the work budget immediately and allows up to ten seconds for delivery before closing the last connection. Check the actual receipt before retrying any interrupted attempt.

## Ultra 205 display connection

**December 27 UTC · The Ultra recovered on the same firmware.** The [paused diagnostic record](evidence/2026-12-27-ultra-205-oled-reseat.json) shows that the previous boot reached 602 failed OLED transfers. Three INA260 power-monitor reads also exhausted retries during the final burst. The Gamma comparison had no OLED errors. The owner observed glitches and a dark screen after moving the module.

A restart with the connector untouched restored the picture. The owner then found the removable display loose or uneven and reseated it with all power disconnected. After the cold boot, the temporary identification indicator and normal updates were visible. No OLED, sensor or watchdog error appeared through 375 seconds of uptime, including 61 idle samples over 303 seconds. The pause symbol was consistent with the reported mining state.

Treat the connector on this unit as the leading suspect. The restart alone helped and the first failure on the previous boot was later than the observation window. Recheck before the next sustained session. A recurrence warrants isolating the module, socket and shared bus.

## OLED recovery and independent stops

**December 27 UTC · All four stop checks passed on firmware `a3dcac6c`.** See the [hardware record](evidence/2026-12-27-oled-and-independent-stops.json) for exact pins, timings, the excluded attempt and test limits. Each miner ran one at a time with the other paired and idle. Both streams remained continuous in each accepted run. The longest observed gap was 10.336 seconds.

| Board     | Stop onset from a 60-second lease request | Serial heartbeats | Stop onset from observed USB loss |
| --------- | ----------------------------------------- | ----------------- | --------------------------------- |
| Ultra 205 | 60.348 s                                  | 77                | 1.593 s                           |
| Gamma 601 | 60.530 s                                  | 102               | 2.681 s                           |

Both boards reported `lease_expired` after restoration with USB still connected. For cable loss, the host confirmed disconnection and observed the stop independently over Wi-Fi. The first Gamma pull was inconclusive because a browser request was blocked without classification. The repeat identified and blocked the post-disconnect server pause. The times above measure the start of stopping. Cooldown and a separate check of the pause flag followed. No accepted work, passes or subscription changes resulted.

The OLED fix prevents LVGL waiting indefinitely when a synchronous write misses its completion callback. Real I²C errors continued after the Ultra's USB run, reaching 418 failed transfers in the last log sample. The owner confirmed the display kept updating. Neither board reported another task watchdog. The [follow-up inspection](#ultra-205-display-connection) records the powered-off reseat.

## Concurrent physical Gate and fleet monitoring

**December 27 UTC · Gamma 601 passed the cancellation run with Ultra 205 as the idle control.** The [physical record](evidence/2026-12-27-gamma-601-gate-fleet.json) covers one signed lease extension on the shared relay image, with both miners reporting over authenticated WSS. Each miner supplied 15 consecutive readings, two during confirmed Gamma work. The longest gap was 10.080 seconds. The Gamma reported 803 and 923 GH/s in those two samples. The Ultra reported zero.

Cancellation was requested 35.680 seconds after Start. The Gamma confirmed restoration another 48.113 seconds later. A separate LAN read confirmed pause after the quiet period. The saved pools, firmware and subscription were unchanged. The reject-all profile issued no credit or pass. This run did not test the full renewal threshold, task stack margins or an interruption.

**December 27 UTC · Ultra 205 passed the reciprocal cancellation run after display recovery.** The [Ultra record](evidence/2026-12-27-ultra-205-gate-fleet.json) covers the same reject-all profile with the Gamma idle. Both streams delivered 15 consecutive readings, including two each during confirmed work. The longest gap was 10.159 seconds. The Ultra reported 397 and 464 GH/s to the fleet while the Gamma stayed at zero. The lease extension added 19.415 seconds. Restoration took 20.166 seconds from cancellation. The pause flag returned after the quiet period. No pass, credit or subscription change resulted.

The Ultra display was already blank before USB connection. Repeated watchdog traces identified the LVGL task waiting for a display flush. A USB reset attempt left uptime unchanged. An AxeOS restart restored the display and the original paused image. The owner observed normal operation throughout the subsequent run, and the fresh boot log contained no display or I²C errors. The trigger remains unresolved. See the [supervised checklist](m3-supervised-acceptance.md) before continuing.

## Private AWS renewal rehearsal

**2026-12-24 UTC · The [Ohio software rehearsal](evidence/2026-12-24-aws-gate-fleet.json) passed on disposable accounts.** Both simulated workers reported over WSS while taking turns on Gate. Each independently verified software share contributed 429 expected hashes. The service dates stayed fixed until a separate synthetic completion. Two receipts added 60 days despite a dropped response and replay attempts. The [physical runs](#physical-earned-renewals) later exercised the full 2^46 requirement.

The longest healthy reporting gap was 10.005 seconds. During a deliberate relay interruption, only the affected reporter went stale. Its lease extended twice and it reconnected once after a 45.227-second gap. Cancellation, USB loss and lease expiry granted no service.

On December 27 UTC, one local regtest block advanced the independent chain from 135 to 136. Core left initial sync and the existing pilot passed its host health check. Check tip freshness again after parking the host. This maintenance was separate from the software rehearsal.

## Gate and fleet renewal in software

**2026-12-24 UTC · Both simulated workers passed the local regression.** The [software record](evidence/2026-12-24-gate-fleet-renewal.json) pins the four revisions, application digests, policy and test dates. The rehearsal used a temporary signer and checked the archived relay image against cached public inputs. The [private AWS rehearsal](#private-aws-renewal-rehearsal) followed this local run. See the subsequent [earned renewals](#physical-earned-renewals) and [lifecycle tests](#subscription-lifecycle-and-recovery).

| Run                      | Observation                                                                                                                                                       | Account effect                                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Reject-all TLS           | Both workers extended a lease, cancelled and restored. Separate simulated disconnect and lease expiry stopped work.                                               | No credit or receipt.                                            |
| Independent share checks | Each worker submitted one software share. The verifier, Gate and browser agreed on 429 expected hashes.                                                           | Expiry stayed unchanged.                                         |
| Simulated completion     | The test fixture supplied the remaining threshold separately for each worker. Chrome retried a lost response. Gate rejected that retry and both explicit replays. | Two receipts added 60 days total to the same disposable account. |

Both authenticated WSS reporters supplied at least two active readings per worker in the delivery run. The largest gap across the final rehearsals was 10.004 seconds. These checks demonstrate delivery and recovery. A full renewal still requires 70,368,744,177,664 expected hashes of verified work in a dedicated session.

## Cold boot recovery on both miners

**2026-12-23 UTC · Both miners resumed telemetry on the saved pairing.** The [cold boot record](evidence/2026-12-23-fleet-cold-boots.json) covers one supervised power cycle per board with both USB cables removed. Both ran the same [clock-fix firmware](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/29d40bceb4e80b503b5db582087f03cbf0f05063).

The Gamma started on `b3b18c88` in `ota_1`. The USB updater matched the registered board, verified the inactive application by readback and selected `ota_0`. The Gamma marked the trial valid. The running digest and paused settings matched after the 125-second observation window. The Ultra already had the target image in `ota_1` and required no write.

| Board restarted | Uptime in first AWS sample | Oldest reading from the other board during observation |
| --------------- | -------------------------- | ------------------------------------------------------ |
| Gamma 601       | 15 seconds                 | 8.841 seconds                                          |
| Ultra 205       | 13 seconds                 | 9.317 seconds                                          |

Both devices reported a power-on reset, clock synchronization, a stored pairing and an authenticated relay. Each restarted its sample sequence at one. The other device stayed online in all 20 observations per test. The times above come from board uptime and exclude the time power was disconnected.

Mining remained paused, with boot mining disabled and zero reported hashrate. This session used private HTTPS access on the home network. It did not exercise cellular access, a Mac-offline session, live mining or the Gate under load.

## Physical fleet monitoring

**2026-12-23 UTC · Two physical miners on private AWS staging.** The [run record](evidence/2026-12-23-physical-fleet.json) identifies the builds and observed limits. The owner enrolled a real passkey after the CPU regtest share, test threshold event and SES email verification. Each pairing required fresh owner verification and a signed USB response from the registered board. The miner then authenticated its own outbound WebSocket over TLS.

| Board     | Firmware   | What happened                                                                                                                                                                                                                                                         |
| --------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gamma 601 | `b3b18c88` | Moving the relay stack to external RAM and keeping signing and storage on the internal Gate owner enabled pairing. The Gamma continued reporting throughout the Ultra outage. This initial build predates the [cold boot retest](#cold-boot-recovery-on-both-miners). |
| Ultra 205 | `29d40bce` | A failed Gate startup on the first relay build triggered automatic rollback. Deferred startup let `1a823d2b` pair. After power loss the saved pairing loaded but TLS waited on the clock. Immediate synchronization restored the original grant without rebinding.    |

The owner saw both miners on a phone over home Wi-Fi after USB removal and browser closure. Both boards stayed paused. A typical local comparison showed about 5 W and 3,670 RPM on the Gamma and about 0.8 W and 3,170 RPM on the Ultra. Paused sensor values are unavailable and can appear as zero. The initial account CSV had 13 rows. The same export function later returned 43 rows for the owner and none for a separate synthetic account.

During the Ultra outage the owner observed stale status and received a single offline notification in the app and by email. After the repair, the service recorded one recovery. The [USB updater](https://github.com/bright-builds-llc/bitaxe-infrastructure/tree/main/scripts/usb-update) automatically entered the bootloader and verified both writes on the Ultra. Neither required a BOOT press. Both active slots were preserved during their respective updates and the factory partition remained outside the write set.

**Open checks.** The Mac stayed online. The carrier changed the phone's source address between requests, so the owner deferred separate-network acceptance. The physical grants were retained. No live payout, mining under load or Gate regression on the new images was tested in this fleet session.

## Ultra 205 supervised transport

**2026-12-23 UTC · One physical Ultra 205 passed three isolated sessions.** The [sanitized results](evidence/2026-12-23-ultra-205-acceptance.json) cover firmware `2b43b389` on a BM1366, the Gate browser page with a local serial bridge and native TLS from the miner to the private AWS adapter. Each run received one synthetic difficulty-4096 job. The ordinary pool was stopped and no work credit or rewards were issued.

| Test                     | Observed stop and restoration                                                                                                                                                                                                                                                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Renewal and cancellation | The Ultra acknowledged Start at 13.025 seconds and renewal at 19.648 seconds. The renewal extended the same lease by 19.580 seconds. Cancellation produced a confirmed baseline 19.814 seconds later.                                                                            |
| Expiry                   | The local test page withheld renewal while continuing USB heartbeats. The longest observed gap was 1.105 seconds. AxeOS first showed stopping at 60.114 seconds. The controller confirmed `lease_expired` and restoration.                                                       |
| Physical USB loss        | The operator disconnected only USB during active work. The Mac detected loss 26.094 seconds after Start. Wi-Fi polling showed stopping 2.183 seconds after detection and idle power after 21.795 seconds. The board stayed powered and USB remained absent through verification. |

All three runs ended paused with the checked pool fields unchanged, mining on boot disabled, zero hashrate and no observed reboot or fallback. The highest sampled board sensor reading was 50 °C. The operator reported normal display and fan behavior. The current-boot log showed no display or I²C failures before or after any run. Continue checking the [earlier intermittent display issue](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/blob/2b43b3897df0148eb119d4ca836c17a270ed15b2/docs/project/gate-integration-evidence.md) during longer sessions.

Timings are measured at the host. The disconnected board could not report its internal stop reason over USB. Neither native Chrome port selection, fleet pairing nor mainnet acceptance was tested here.

## Gamma 601 independent stops

**2026-12-22 UTC · One physical Gamma 601 passed the lease expiry and USB loss checks.** The [run record](evidence/2026-12-22-gamma-601-independent-stops.json) includes the missed first unplug window. Both passing runs began paused and used the same isolated firmware and zero-credit TLS fixture as the cancellation test below. A local browser test build disabled the renewal scheduler and left the serial heartbeat running. The host sent no cancellation or pause command.

| Scenario                  | Stop evidence                                                                                                                                                                                       | Restoration evidence                                                                                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No renewal, USB connected | The signed lease lasted 60 seconds. AxeOS first showed stopping 60.568 seconds after the Start request. The longest observed outgoing heartbeat gap was 1.112 seconds, below the 2.8-second cutoff. | The controller reported `lease_expired` and confirmed baseline restoration. The pause flag returned after release.                                                               |
| USB unplugged under load  | The operator unplugged USB while power remained connected. The Mac detected loss at 38.729 seconds. AxeOS first showed stopping 2.191 seconds later, about 19 seconds before the lease deadline.    | The first idle reading was 50.228 seconds after detected loss, including cooling. The monitor confirmed zero hashrate and the paused state over Wi-Fi while USB remained absent. |

Both runs preserved the checked pool fields, firmware digest and boot setting. Uptime continued without a reboot. The first USB attempt ended without an observed disconnect and does not count as a pass. The second attempt establishes an early stop following USB loss. The exact internal cause was unavailable over the disconnected serial port. Timings reflect host observations, including polling delays, and do not measure the instant the chip stopped hashing.

## Gamma 601 encrypted Gate session

**2026-12-22 UTC · One supervised physical Gamma 601 passed the isolated transport test.** The [sanitized run record](evidence/2026-12-22-gamma-601-transport.json) pins the image, service revisions and timing. The Gate page used a local USB bridge to the physical board. The miner connected over TLS to the private AWS adapter. The ordinary pool was stopped. The isolated test fixture had no upstream and rejected the one submitted share as designed.

| Observation  | Result                                                                                                                                          |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Start        | The board acknowledged the signed lease after 12.266 seconds and reported one difficulty-4096 job.                                              |
| Renewal      | At 19.926 seconds the board confirmed renewal of the same lease and extended its expiration by 19.852 seconds.                                  |
| Cancellation | The controller sent Cancel at 20.045 seconds. AxeOS reported stopping, then paused.                                                             |
| Restoration  | The controller confirmed cancellation and baseline restoration 47.718 seconds after Cancel. The USB bridge closed and the serial port was free. |

The first paused activity reading preceded the return of the separate pause flag. After the firmware's 15-second quiet period, the pause flag was set, mining on boot remained disabled, hashrate was zero and power was about 5 W. The app checksum and checked pool settings matched the baseline. The supply reading remained near 5.45 V at idle. The highest sampled chip temperature was 42.75 °C. Cached readings during cooling cannot establish the exact instant the ASIC powered down.

This run did not exercise native Chrome serial selection, interruption, sustained performance, signup, remote pairing, the Ultra 205 or mainnet. Synthetic work earned no credit or reward.

## Private staging candidate

**2026-12-20 UTC · Software scope only.** See [machine-readable results](evidence/2026-12-20-private-staging.json) for revisions, image hashes, fees, and separate local and AWS observations. The original checkouts and earlier results below remain historical references.

| Owner                                                                                                                        | Revision   | Scope                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [Gate](https://github.com/bright-builds-llc/bitaxe-turnstile-system/commit/058b913d326991b3c65d6eb74603af880ce2b986)         | `058b913d` | Signed offer, TLS leases, independent adapter checks, reference redemption and signup bridge                                          |
| [Firmware](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/2b43b3897df0148eb119d4ca836c17a270ed15b2)          | `2b43b389` | Host, QEMU and image checks, public reference trust only                                                                              |
| [Pool library](https://github.com/bright-builds-llc/p2poolv2/commit/409540ddb425902b12fa1a26ca05e6528d242f60)                | `409540dd` | Independent job validation, admission before tracking and submission results                                                          |
| [Hydrapool](https://github.com/bright-builds-llc/hydrapool/commit/b2cbeea4f572415abcacbbeb8ad87ad2b867a02f)                  | `b2cbeea4` | v2.7.0 fork, operator tests and scaled regtest difficulty. AWS builds `10ca404a`, the same application before harness and CI changes. |
| [Management](https://github.com/bright-builds-llc/bitaxe-worker-management/commit/4bcfc35da977d067bf91752bfba336465bb9a190)  | `4bcfc35d` | Private grant callback, passkeys, pairing and read-only monitoring                                                                    |
| [Infrastructure](https://github.com/bright-builds-llc/bitaxe-infrastructure/commit/ba11f0caf86122ccf412f7b24202b88f9b183f15) | `ba11f0ca` | Private Ohio stacks, signed-offer rehearsal, isolation and recovery probes                                                            |

### Checks by boundary

- **M0.** All 19 shared fixture files matched at the Gate and firmware commits. ESP-IDF v6.1 built the baseline `e5f8432c` and the candidate. The latter passed 711 host tests, the same 711 with sanitizers and 325 QEMU tests. The build receipts include the application and ELF hashes. Keep the earlier image and device-specific settings available for recovery.
- **P1.** [Library CI](https://github.com/bright-builds-llc/p2poolv2/actions/runs/50579301842) and [pool CI](https://github.com/bright-builds-llc/hydrapool/actions/runs/50580536174) passed. Two 210 bp blocks with 1,047 and 1,048 sats in fees paid the service 105,000,021 and 105,000,022 sats. A separate zero-fee block paid the miner in full. Separate concurrent listeners retained 210 bp for an existing miner and admitted a new miner at 150 bp. Neither malformed payout reached clients. Core rejection also withheld both jobs.
- **M1.** The Gate suite passed 497 Rust tests with two separate integration cases ignored and 1,597 Bun tests. A stale zero-fee disclosure failed during review. The updated terms explain when the adapter checks the split and preserve the legacy limitation. Management tests cover direct signup refusal, copied references, single-use proof, racing recipients, expiry, restart and mail reconciliation.
- **M2.** Management tests cover isolation, revocation, invalid sequencing, retention, temperature and offline alert deduplication. A local browser with a virtual passkey paired two simulated identities and verified export and independent revocation. Alerts used test delivery. The pilot supports one passkey per account and a single database writer. Recovery and re-pairing a revoked identity are open.

### Local and AWS regtest

[Gate CI](https://github.com/bright-builds-llc/bitaxe-turnstile-system/actions/runs/50582277081) passed all four role profiles. On the Mac, run `scripts/rehearse-production-path.sh` in the Gate checkout with `BWG_REHEARSAL_HYDRAPOOL` set to the tested executable and `BWG_REHEARSAL_MANAGEMENT` set to the built management checkout. Repeat with `--standard-worker`. Unset both options to repeat the legacy control.

| Local journey           | Jobs admitted and relayed | Real acknowledgements | Synthetic threshold events | Redemption / replay |
| ----------------------- | ------------------------- | --------------------- | -------------------------- | ------------------- |
| Simulated USB, split    | 4 / 4                     | 48                    | 1                          | 200 / 401           |
| Standard Stratum, split | 9 / 9                     | 48                    | 1                          | 200 / 401           |
| Legacy zero fee         | 4 / 4                     | 49                    | 1                          | 200 / 401           |

Both split journeys verified one synthetic mailbox and reached passkey enrollment. Late deliveries after completion were refused. The worker continued briefly after the standard journey completed. See the separate acknowledged and refused counts in the JSON. These local runs used loopback TCP. The AWS run below used TLS.

The [AWS runbook](https://github.com/bright-builds-llc/bitaxe-infrastructure/tree/ba11f0caf86122ccf412f7b24202b88f9b183f15) and [offline CI](https://github.com/bright-builds-llc/bitaxe-infrastructure/actions/runs/50583443721) cover an operator-restricted environment. The TLS checks accepted the configured hostname, rejected a wrong hostname on all three ports and passed a certificate renewal dry run. The initial fixture could not read the chain marker as an unprivileged user. Making just that public label readable allowed the negative cases to demonstrate rejection of a wrong network and a non-test database before SQL.

1. With the Authority and adapter stopped, the ordinary TLS miner submitted block 133. Core confirmed 4,895,000,000 regtest satoshis for the miner and 105,000,000 for the service.
1. Chrome checked the signed split and the CPU worker checked the actual coinbase. One real non-block share earned one unit of credit. The offline regtest fixture supplied the remaining threshold. This did not demonstrate enough organic work for a full signup.
1. The browser redeemed once, verified a synthetic mailbox, registered a virtual passkey and signed back in. Two simulated devices paired, reported over WSS and exported account CSV. Revoking one refused its reconnect and left the second reporting. The test then revoked the second.
1. Restarting PostgreSQL, management and the Gate services and retrying the callback preserved one pass, one action, two acknowledged events, one consumed grant and one account. The spent signup stayed closed. No verification message remained queued. A full host reboot preserved health, image IDs and chain height. A search of all three Gate databases found no synthetic email domain in their data.

### Acceptance still required

The software candidate uses a public firmware trust profile. The private AWS test issuer is independent. Do not flash or reuse that test signer for hardware. Before a supervised session, reconcile owner-signed trust, approved payout addresses, recovery settings and the network. Check each board independently for TLS failure handling, display behavior, thermal safety and restoration after interruption. Then repeat pairing and telemetry from another network with USB disconnected and the original computer offline.

No Gamma 601 or Ultra 205 was flashed or qualified here. No live pool, mainnet sync, real payout or production email delivery was exercised. Subscription renewal, user recovery and public access remain outside this scope.

## Candidate revisions

**M0 · 2026-12-19 · Open.** The [Gate follow-up](#gate-follow-up-on-2026-12-19) passed software CI and [both regtest journeys](#regtest-rehearsals-on-2026-12-19). Physical device compatibility remains open. This table preserves the original comparison of the published default branches.

| Component             | Candidate                                                                                                                       | Evidence                                                                                                                                                                                                                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gate, SDK and adapter | [main at 4facda4](https://github.com/bright-builds-llc/bitaxe-turnstile-system/commit/4facda4d805fee6f6a4687d56a6deddc9bf55f62) | [Verify failed](https://github.com/bright-builds-llc/bitaxe-turnstile-system/actions/runs/46078590825/job/140772028677) during headless Work Consent verification. The snapshot still said `running`. All four role profiles were skipped.                                                                                |
| C reference firmware  | [master at 4696db23](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/4696db232a357ca64912c17443621dcf04c7a971)   | Existing CI passed [host tests](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/actions/runs/50528755772), [unit tests](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/actions/runs/50528755995) and [firmware build](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/actions/runs/50528755881). |
| Shared fixtures       | Both pins above                                                                                                                 | All 19 copied JSON files matched byte for byte. No device or service ran in this comparison.                                                                                                                                                                                                                              |

### Gate follow-up on 2026-12-19

[Gate f409c96](https://github.com/bright-builds-llc/bitaxe-turnstile-system/commit/f409c965cb8065a4baafafc10f00881f823dc3c1) supersedes the original Gate candidate for browser verification. Keep firmware pinned at `4696db23`. The Gate diff changes the browser runner and simulated serial scenario only. All copied JSON inputs are unchanged from the comparison above.

| Regression case                                       | Observed before                                                                     | Observed with the fix                                                                                                                                                                                                                                         |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Delay the Work Consent vector response by 1.6 seconds | The original runner inspected the page while it still said `running`.               | The runner waits for a terminal status and accepts a completed pass.                                                                                                                                                                                          |
| Return an invalid vector after the delay              | Adding a wait alone let the echoed Playwright selector satisfy the old text search. | The failed status in the final snapshot causes a nonzero exit.                                                                                                                                                                                                |
| Hide the simulated serial page, then leave it         | The old browser scenario expected hiding alone to release the lock.                 | Heartbeats continue while hidden. Leaving stops them, releases the lock and requires explicit readmission under [ADR-0110](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/adr/0110-worker-serial-session-needs-an-open-page.md). |

The delay and invalid vector were temporary test inputs. Local `bun run verify` passed with four Rust test threads after an initial PostgreSQL connection error. The affected suite passed separately on retry. The full run counted 495 Rust and 1,588 Bun tests passed. The two Hydra integration cases require their separate runner.

[GitHub Verify](https://github.com/bright-builds-llc/bitaxe-turnstile-system/actions/runs/50547338281) passed on Linux for the new Gate candidate. The Client, Gate Authority, Pool Adapter and Relying Service profiles all ran and passed. The browser tests used a simulated serial device. That workflow does not run the standalone regtest rehearsals or qualify hardware.

### Regtest rehearsals on 2026-12-19

**Both software journeys passed.** The [Gate runner](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/scripts/rehearse-production-path.sh) ran twice from a clean checkout of `f409c96` on macOS arm64. Each run started an isolated regtest stack with Bitcoin Core 31.1, patched Hydra 0.12.0, PostgreSQL, the Gate Authority, Pool Adapter and reference service. Both used test keys and `account-creation.standard.v1`.

| Observed result                                               | Simulated serial | Standard Stratum V1 |
| ------------------------------------------------------------- | ---------------: | ------------------: |
| Runner exit code                                              |                0 |                   0 |
| Browser journey duration                                      |             60 s |                81 s |
| Renewals / lease windows with acknowledged shares             |            1 / 2 |               1 / 2 |
| Jobs relayed with matching admission                          |           4 of 4 |              9 of 9 |
| Real shares credited at the first check after a new tip       |                5 |                   5 |
| Real shares acknowledged at final read                        |               47 |                  48 |
| Additional shares refused because the challenge was satisfied |                1 |                 110 |
| Pending deliveries at final read                              |                0 |                   0 |
| Redemption / replay HTTP status                               |        200 / 401 |           200 / 401 |

Both CPU miners produced real regtest shares and advanced Verified Progress. Each lease survived a new Bitcoin tip with one stale response and no reconnect. The [browser driver](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/scripts/run-production-path-rehearsal.mjs) then requested **one synthetic share per run** to cross the work threshold. Neither run demonstrates completion from real shares alone.

- **Simulated serial** — `bash scripts/rehearse-production-path.sh` confirmed restoration with reason `challenge_satisfied` after 35,002 ms. The CPU miner stopped and the simulated port was released.
- **Standard Stratum V1** — `bash scripts/rehearse-production-path.sh --standard-worker` showed and withdrew temporary settings. The Pool Adapter cut off the worker 56 seconds after redemption. The pool accepted 158 shares in total. The Gate acknowledged 48 and refused credit for the other 110. The operator remains responsible for restoring the worker's ordinary pool settings.

The [sanitized results](evidence/2026-12-19-regtest.json) include UTC run times, tool versions and separate binary digests for each build. The binaries differed across runs at the same source revision. See the [pinned sources and patch hashes](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/f409c965cb8065a4baafafc10f00881f823dc3c1/integration/hydra-solo/provenance.json). These runs used the existing single-destination test profile. They do not establish split payouts, mainnet behavior, physical device restoration or email delivery.

### Historical evidence

[Ticket 34 on the Gamma 601](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/blob/4696db232a357ca64912c17443621dcf04c7a971/docs/project/gate-integration-evidence.md#ticket-34-a-spent-gate-pass) used Gate `b8025c9` and firmware `247d2cd`. The action succeeded once and reuse was rejected before expiry. That was a reference action on an earlier image. It establishes neither a working email service nor a passing journey on the candidate pair. See the [criterion-by-criterion evidence](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/4facda4d805fee6f6a4687d56a6deddc9bf55f62/docs/design/core-mvp-evidence.md) for board and simulator coverage.

## Reproduce the fixture comparison

Run from the coordination repository with both sibling clones and the two commit objects available. This reads committed Git objects without changing either checkout. It checks the subset copied by the firmware. Gate-only additions and implementation behavior need separate review.

```bash
(
  set -euo pipefail
  gate=4facda4d805fee6f6a4687d56a6deddc9bf55f62
  firmware=4696db232a357ca64912c17443621dcf04c7a971
  fixtures=components/bwg_worker/host_test/fixtures
  files=$(git -C ../bitaxe-esp-miner-c ls-tree -r --name-only "$firmware" "$fixtures")
  count=0
  while IFS= read -r file; do
    case "$file" in
      */controller/*.json) profile=bwg-worker-controller-0.4 ;;
      */deployment-trust/*.json) profile=bwg-worker-deployment-trust-0.2 ;;
      */onboarding/*.json) profile=bwg-bitaxe-onboarding-0.2 ;;
      */possession/*.json) profile=bwg-worker-possession-0.2 ;;
      */serial/*.json) profile=bwg-worker-serial-0.2 ;;
      *.json) printf 'Unmapped fixture %s\n' "$file" >&2; exit 1 ;;
      *) continue ;;
    esac
    source_file="conformance/$profile/${file##*/}"
    expected=$(git -C ../bitaxe-turnstile-system rev-parse --verify "$gate:$source_file")
    actual=$(git -C ../bitaxe-esp-miner-c rev-parse --verify "$firmware:$file")
    if [[ "$actual" != "$expected" ]]; then
      printf 'Mismatch in %s\n' "$file" >&2
      exit 1
    fi
    count=$((count + 1))
  done <<< "$files"
  test "$count" -eq 19
  printf 'Matched %s fixtures\n' "$count"
)
```

## Verification sequence

Use these component-owned commands to repeat a check or fill an evidence gap. Execute in separate clean checkouts at the intended pins. Record each result individually. A failure in one repository need not prevent independent checks in another.

| Scope             | Working directory and prerequisites                                                                                                                                                          | Entry point                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Browser failure   | Gate, matching CI toolchain, frozen Bun dependencies, Chrome and Docker                                                                                                                      | `bun run test:browser`, then `bun run verify`                                                                                                                    |
| Role profiles     | Gate, same environment                                                                                                                                                                       | Run `bun run conformance` separately with each argument `client`, `gate-authority`, `pool-adapter`, `relying-service`                                            |
| Firmware protocol | C fork, submodules, Python, C compiler, pkg-config and libsodium                                                                                                                             | `bash tools/run_bwg_host_tests.sh` runs plain and sanitized variants                                                                                             |
| Image build       | C fork, toolchain for that revision                                                                                                                                                          | `bun scripts/bright-builds-check.ts all` and `idf.py build`. Record the image digest and distinguish a development build from a signed reference package.        |
| Software journey  | Gate, macOS arm64, [rehearsal prerequisites](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/4facda4d805fee6f6a4687d56a6deddc9bf55f62/scripts/rehearse-production-path.sh) | Run `bash scripts/rehearse-production-path.sh` with no flag, then separately with `--standard-worker` and `--negatives`. These use regtest and test keys.        |
| Physical journey  | Selected reference board and qualified image                                                                                                                                                 | Follow the owning repositories' hardware instructions. Record action outcome, attempted replay, interruption, stop and observed baseline restoration separately. |

## Record a run

For each new candidate, add a dated record here or link an immutable report in the owning repository. Copy this checklist into the report. Never replace previous evidence when a pin changes.

- Initiative, date in UTC, responsible repository, environment and precise claim.
- Full commit IDs for each participant, image and package digests, contract versions, pool engine and patch set, node version, network, policy revision and toolchain.
- Simulator or board model, relevant starting state, commands, expected result and observed result per case.
- Passed, failed, skipped or untested for each case, with redacted evidence links. Record the first failure, assigned follow-up and what remains unproven.
- Last passing set for this scenario, migration constraints, recovery steps and rollback result if tested.

Only mark a set known to work for the exact scenario it passed. Keep credentials, personal data, device identifiers, payout addresses and raw traces out of this record.
