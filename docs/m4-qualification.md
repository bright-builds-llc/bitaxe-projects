# M4 private qualification

[Plan](m4-hosted-pilot-plan.md) · [Pinned inputs](evidence/m4-candidate.json) · [Measured results](evidence/2026-12-28-m4-private.json) · [M3 review](m3-completion-review.md)

**December 28, 2026 UTC · Private baseline matched. External admission remains closed.** We reproduced the release that earned the two M3 terms, checked the running Ohio regtest artifacts with ingress closed and tested the next changes on disposable state. The new software has not been deployed to the paired pilot.

The [December 29 software rehearsal](m4-software-rehearsal.md) uses this reference release for comparison. The results below describe the earlier baseline.

## Published sources

The [qualification evidence](evidence/2026-12-28-m4-private.json) maps all 37 tested files to the five producer commits and links the push workflows. The only difference from the original inputs is a test runner correction in firmware. Both direct Python execution and test discovery now include all 20 archive and notice cases.

[bitaxe-infrastructure `3c2c2957`](https://github.com/bright-builds-llc/bitaxe-infrastructure/commit/3c2c29573fe094cc186d9a3f5d43d815a7c19e60), [bitaxe-worker-management `efaccead`](https://github.com/bright-builds-llc/bitaxe-worker-management/commit/efacceade63685cbd828a6b4f9c943fadbf6098d), [bitaxe-turnstile-system `0ccc9435`](https://github.com/bright-builds-llc/bitaxe-turnstile-system/commit/0ccc9435b5c32087cb9e8132b69393312d2a45da), [bitaxe-esp-miner-c `75de2736`](https://github.com/bright-builds-llc/bitaxe-esp-miner-c/commit/75de27362eb39b54d385890f1ebb76d50c9390e9) and [hydrapool `95e9c11a`](https://github.com/bright-builds-llc/hydrapool/commit/95e9c11ab3f0718ac898d55a8e22421ef4512e56).

## Reproduce the comparison

Use the workspace layout in [Orchestration](../ORCHESTRATION.md#start-from-the-workspace). The verifier and clean-checkout helper live in `bitaxe-infrastructure/scripts/release`. Use Git, jq, Bun 1.4.2, Node 24 and Python 3.11 or newer. Choose a new output directory for each run.

```bash
manifest=docs/evidence/m4-candidate.json
workspace=.codex/m4-clean
archive=../bitaxe-esp-miner-c/build/m2/relay-a3dcac6c
../bitaxe-infrastructure/scripts/release/prepare "$manifest" .. "$workspace"
just candidate "$workspace" "$archive"
```

The accepted firmware archive stays private. Its digest list covers 14 files including the app, ELF, bootloader, trust and notices. Source pins refer to clean detached checkouts. Preserve the originals for the lifetime of the shared clones. The results preserve the file hashes used during qualification and identify the subsequent producer commits separately. Publishing the tests and recovery tools leaves the deployed release pins unchanged.

The local comparison reports the deployment as unchecked. In an approved private window, use the infrastructure release guide to collect a fresh read-only inventory and pass it to `verify.py --runtime`. Compare the served application separately from the local dashboard build because their build times differ. Close access before the check and verify the host is parked afterward.

## What passed

| Boundary             | Observation                                                                                                                                                                                                                        | Limit                                                                                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Release identity     | Six repositories, 14 archive files, schema and lock pins, browser assets and the running Linux inventory matched. Altered copies of the app, Gate browser, Hydrapool lock and each of three image IDs were refused.                | A matching private release does not grant distribution or public admission.                                                                                                        |
| Signup and work      | Simulated serial and standard Stratum clients verified 5 and 9 admitted split jobs respectively. The serial flow reached passkey enrollment through one local verification message. The negative journey refused a spent pass.     | Both used synthetic completion after real software shares. No new full-threshold hardware signup was attempted.                                                                    |
| Ordinary mining      | Two ordinary clients held their connections across a real Authority and adapter stop. Core confirmed block 133 while both roles were down and 134 after restart. The restarted Gate then completed the two simulated renewals.     | Local isolated topology. The deployed physical preview still stops the ordinary pool.                                                                                              |
| Coordinated recovery | Two complete runs restored three PostgreSQL databases and one SQLite file into fresh destinations. Four matching event identities led to two consumed passes and two receipts. Repeating both callbacks left the ledger unchanged. | The final run rejected eight mixed or missing sets and four altered images. The in-process key and cutoff record are temporary.                                                    |
| Component recovery   | Gate recovered a pending result after losing the source database. Management preserved history, revocation and passkey access. Its compatible predecessor accepted an outstanding callback once while new starts were refused.     | The predecessor and successor share the same runtime schema. There is no evidence for arbitrary downgrades, asynchronous disaster recovery or loss after the last complete cutoff. |
| Firmware             | Both the baseline and a newly built private image passed archive checks. A separate unprovisioned export omitted Nippo and Angel Wish and passed source and binary checks.                                                         | The installed image retains the inherited fonts. The alternative has no admitted Gate identity or relay, hardware display check or redistribution approval.                        |

## Operator decisions and follow-up

Use the [private operator checklist and participant disclosure](m4-pilot-operations.md) to prepare each supervised window.

1. **Release operator.** Review the published changes and qualify the candidate artifacts before changing deployment selectors. Preserve the M3 manifest as a fallback comparison. Reproduce checks using actual pinned builds and cold dependency installs. Never substitute a test-only image for the installed recovery slot.
1. **Hosting and recovery.** Use the restricted Ohio regtest host in scheduled windows. The project cost tag is active. The $150 monthly tagged budget tracks actual spend with email alerts above 50%, 80% and 100%. Alert registration was verified, delivery was not exercised. Check current usage and coverage separately because the tag was just activated. Alerts do not stop resources. Verify the four-hour stop timer, private routes and local mail before work. Keep unauthenticated RPC and internal callbacks unreachable.
1. **Before hardware.** Prepare a reviewed, provisioned release from a distributable source tree. Verify its board-specific trust and images. Keep the scaled CPU backend isolated from all physical workers. Provide independent ordinary and Gate backends in the hosted environment, repeat the outage drill there, and use a fresh test owner with an authorized enrollment pair. Preserve the current pilot and recovery material.
1. **Before external access.** Name the support contact and stop authority, resolve release and notice review, and exercise a supported recovery path for loss of the sole passkey. Complete the deferred M2 independent-access test with the Mac offline on a separately approved network. Keep cellular and mainnet deferred. Obtain approval for any external invitation or real application mail.
1. **If a check fails.** Disable new starts, end leases safely and keep a compatible delivery worker until recorded actions reconcile. Withhold restored access and sends when the cutoff, revocation inventory or provider outcome is uncertain. Keep the incident timeline private. Record only redacted counts, timings, source revisions and outcomes here.

The [Gamma inspection](compatibility.md#gamma-601-read-only-inspection) passed. Use the [M4 hardware runbook](m4-supervised-acceptance.md) for the remaining checks. The [offline preflight](evidence/2026-12-28-m4-hardware-preflight.json) records the six published revisions, 14 CI results, candidate image and outstanding admission checks. Keep the hosted feature read-only and ordinary mining independent of account benefits.
