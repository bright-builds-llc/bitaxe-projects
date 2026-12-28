# Cross-repository work

[Home](README.md) · [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md) · [Compatibility](docs/compatibility.md)

Use this repository to answer three questions. Which user journey is changing? Which revisions work together? What evidence would let us ship or roll back? Each component retains its own build, task tracker and release cycle.

## Start from the workspace

Run these commands with Just, Bun and Git from anywhere inside the coordination repository. Keep the following seven repositories as sibling checkouts.

| Project                | Checkout selected by the tools                            |
| ---------------------- | --------------------------------------------------------- |
| Coordination           | `bitaxe-projects`, the directory containing this Justfile |
| Gate                   | `bitaxe-turnstile-system`                                 |
| C firmware             | `bitaxe-esp-miner-c`                                      |
| Pool library           | `p2poolv2-p1-port`, falling back to `p2poolv2`            |
| Pool application       | `hydrapool-p1-port`, falling back to `hydrapool`          |
| Management             | `bitaxe-worker-management`                                |
| Staging infrastructure | `bitaxe-infrastructure`                                   |

```sh
just status
just doctor
just compatibility
```

The commands use locally cached Git refs and disable optional Git writes. They never fetch, switch branches, install tools, run sibling scripts or access hardware. Output omits changed filenames, raw fixture contents, remote URLs, credentials and tool diagnostics.

| Command              | How to interpret the result                                                                                                                                                                                                                                          |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `just status`        | Each row gives the checkout, branch, abbreviated commit, dirty state and upstream divergence. `+2 -1` means two commits ahead and one behind. A different cached default is compared separately.                                                                     |
| `just doctor`        | Includes status. Checks Gate build tools and browser, Chrome, Docker daemon access, firmware host tools and submodules, pool test tools and harness, and installed management dependencies. AWS CLI, ESP-IDF and macOS arm64 support are optional. No AWS API calls. |
| `just compatibility` | Reads the Gate and firmware commits only. Compares committed Git blob IDs for all 19 [reviewed fixtures](scripts/workspace-fixtures.ts) and prints both full revisions. Staged and uncommitted edits do not affect the result.                                       |

For the pool forks, a preferred P1 worktree can differ from the primary checkout while a proof is in progress. Status and doctor warn when the commits differ or the preferred folder is absent. A present but invalid P1 checkout fails instead of falling back silently. Missing, unreadable or uninitialized checkouts also fail these commands. Dirty trees, detached HEAD, branch drift and unknown defaults are informational. Doctor fails if a required prerequisite is missing and warns for optional ones.

Compatibility fails if either commit cannot be read, a required fixture is absent or changed, or an unmapped JSON file appears in the firmware fixture tree. When changing versions, review the explicit mapping alongside both producers' contracts. A pass covers those shared inputs only. It leaves Gate-only additions, running services and board behavior untested. For the historical pinned comparison and integration checks, see the [compatibility record](docs/compatibility.md).

A cached comparison can be stale. When ready to synchronize a particular checkout, coordinate with its owner and use that repository's normal sync workflow. If the team is working in a sibling, leave its branch and index alone.

Run `bun test scripts/workspace.test.ts` to exercise the three recipes against isolated temporary Git repositories. No sibling checkout, daemon or hardware is needed for those tests.

Read each checkout's own instructions before changing it. For a pinned run, use a clean disposable checkout of each selected commit with its own dependencies. Avoid linking a build to whatever happens to be checked out next door.

When a new component is ready for implementation, confirm its public name, owner and license. Create its own Git root, adopt Bright Builds using the [local setup guidance](AGENTS.md#repo-local-guidance), publish a minimal testable contract and add it to the [ownership table](ARCHITECTURE.md#who-owns-each-decision). Use synthetic examples in public materials. Design work can stay here until implementation begins.

## Verify the M4 baseline

Use the [clean-checkout instructions](docs/m4-qualification.md#reproduce-the-comparison) and run `just candidate WORKSPACE ARCHIVE` from this repository. This read-only comparison requires the infrastructure verifier and an operator-supplied private archive. A successful local result still reports the runtime as unchecked. Use the separate operator collection step in an approved private regtest window.

## One initiative, several changes

1. **Describe the outcome here.** Use a roadmap ID and one observable journey. Link the relevant decision, open questions, owning tasks and acceptance evidence. A coordination issue can hold these links. Keep the detailed task status with the owner.
1. **Identify the contract producer.** Agree on the smallest behavior change, examples, negative cases and compatibility window. Publish versioned schemas, packages and fixtures in the producer repository. BWG owns Gate and controller semantics. Management owns its account API. The pool owns the engine interface.
1. **Assign work by repository.** Link Gate tickets under `.scratch/` and firmware items in `TASKS.md`. Give parallel contributors distinct files and one integration owner. Reserve one board and serial port for one run at a time. Use simulations while hardware is occupied.
1. **Integrate against explicit versions.** Test old consumers with the new producer and new consumers with supported older producers. Reject unknown critical features. For incompatible semantics, introduce a new version and preserve the original interpretation of issued artifacts. Follow [BWG versioning](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/adr/0057-version-bwg-security-semantics-strictly.md).
1. **Release in dependency order.** Land additive support first, then consumers, then enable the feature for the tested set. Keep the old path available through the agreed compatibility window. Pin released artifacts instead of importing sibling source or adding first-party Git submodules.
1. **Close at the journey level.** Link the [compatibility record](docs/compatibility.md#record-a-run) and remaining gaps. A merged pull request proves only that its change landed.

### Example · M1 signup

| Owner        | Work that can start independently                                                                                                    | Integration checkpoint                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Management   | Model pending signup, first-recipient binding, test mail delivery and a verified account                                             | A real redemption authorizes exactly one pending signup.                                      |
| Gate         | Confirm which existing SDK and Relying Service interfaces cover the action. Supply reference success, replay and expired-pass cases. | The management backend consumes the same pass format without exposing email to the Authority. |
| Firmware     | Reuse the qualified browser and device path. Open a firmware task only for a demonstrated capability gap.                            | A named board restores its baseline after completion and interruption.                        |
| Coordination | Prepare the mailbox assertions and link exact revisions, owned tasks and logs                                                        | A second submission cannot send to a second address.                                          |

## How to handle a failed integration

Capture the first failure and the smallest reproducible scenario before changing a dependency. Compare with the last passing set for that scenario, varying one component at a time. If no prior set exists, report the gap. Route a producer fixture mismatch to the contract owner and a behavior mismatch against matching fixtures to the implementation owner.

For a deployed regression, pause affected new work and restore the last compatible service set only after checking migration compatibility. Preserve issued policy versions, spent passes, accepted work and entitlement records. Let active leases stop safely. If data cannot be rolled back safely, keep the affected path disabled and repair forward. Repeat the failing journey and its recovery case before reopening it.

## Automation plan

Stages 1 and 2 are available above. These later stages are proposals.

| Stage | Proposed command                           | Acceptance condition                                                                                                                        |
| ----- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 3     | `just verify`                              | Delegate to component checks, show a result per role and preserve nonzero exits. Never report a skipped check as passed.                    |
| 4     | `just up`, `just test-e2e` and `just down` | Reuse the Gate's regtest harness, add the management app and test mailbox when available, and tear down only resources started by this run. |

Add a machine-readable revision manifest when the first repeated comparison needs automation. Keep human conclusions and limitations with the run evidence. Derive summaries from it.

**CI plan.** Component CI owns fast tests and published contracts. Coordination CI can check links, pinned fixtures and software journeys against a selected revision set. Run heavier rehearsals on compatible hosts. Keep live hardware, signing credentials and production data out of untrusted pull requests. A local rehearsal must never silently select a real pool, send real email or flash a miner.
