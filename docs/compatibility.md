# Compatibility record

[Home](../README.md) · [Architecture](../ARCHITECTURE.md) · [Roadmap](../ROADMAP.md) · [Cross-repository work](../ORCHESTRATION.md)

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
