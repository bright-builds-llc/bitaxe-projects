# Bitaxe projects

<!-- bright-builds-rules-readme-badges:begin -->

<!-- Managed upstream by bright-builds-rules. If this badge block needs a fix, open an upstream PR or issue instead of editing the downstream managed block. Keep repo-local README content outside this managed badge block. -->

[![GitHub Stars](https://img.shields.io/github/stars/bright-builds-llc/bitaxe-projects)](https://github.com/bright-builds-llc/bitaxe-projects)
[![License](https://img.shields.io/github/license/bright-builds-llc/bitaxe-projects?style=flat-square)](./LICENSE)
[![Bright Builds: Rules](https://raw.githubusercontent.com/bright-builds-llc/bright-builds-rules/main/public/badges/bright-builds-rules-flat.svg)](https://github.com/bright-builds-llc/bright-builds-rules)

<!-- bright-builds-rules-readme-badges:end -->

This repository coordinates the open-source Bitcoin Work Gate, miner firmware, hosted fleet management, and an independently usable Bitcoin mining pool. It records product decisions and cross-repository acceptance tests. The services and firmware live in separate repositories.

## Start here

Check out the [workspace repositories](ORCHESTRATION.md#start-from-the-workspace) side by side. Run `just status`, `just doctor` and `just compatibility` here to check revisions, tools and shared fixtures.

Both miners have reported to the [physical fleet dashboard](docs/compatibility.md#physical-fleet-monitoring) without USB. Each has earned a full renewal on private regtest. The [M3 completion review](docs/m3-completion-review.md) records the evidence and limits. The [first private M4 checks](docs/m4-qualification.md) cover the release manifest, service recovery and ordinary pool continuity. The [closed AWS rehearsal](docs/m4-software-rehearsal.md) covers account recovery, signup through renewal and failure handling. The [hosted pilot plan](docs/m4-hosted-pilot-plan.md) tracks remaining admission work. Independent access remains open. Cellular and mainnet are deferred.

| If you want to…                                      | Read                                                   |
| ---------------------------------------------------- | ------------------------------------------------------ |
| Understand which repository owns a change            | [Architecture and service boundaries](ARCHITECTURE.md) |
| Pick the next deliverable and check its dependencies | [Roadmap and acceptance criteria](ROADMAP.md)          |
| Coordinate several checkouts or plan a rollout       | [Cross-repository workflow](ORCHESTRATION.md)          |
| Find tested revisions, failures and evidence gaps    | [Compatibility record](docs/compatibility.md)          |

## Ownership

The [ownership table](ARCHITECTURE.md#who-owns-each-decision) maps each component to its repository and separates current implementations from proposals.

Publish source, build instructions, example configuration and reproducible tests wherever possible. Preserve upstream notices and document licenses per component. Use synthetic examples. Keep operator keys, private infrastructure settings and user records outside public repositories.

## Agreed product direction

- Offer one subscription per account covering its paired fleet. A single miner may perform the work. Every managed device requires separate proof of possession and explicit pairing.
- Require fresh work before sending the first signup email or creating an account.
- Support the modified Bitaxe firmware first. Define worker capabilities independently of board and vendor so a future Antminer implementation can use the same contracts. Stock Bitaxe firmware is outside the initial scope.
- Operate a pool that miners can use without a BWG account, management subscription or custom firmware. Disclose who receives potential rewards before the user starts work.

### Earning an account subscription

Start with dedicated mining sessions. Completing the required verified work earns service for the whole account even if the miner never finds a block. Later, let users opt in to earning service through ordinary mining on our pool. Keep anonymous pool use available. Count each unit of accepted work toward at most one subscription benefit.

The [pilot defaults](docs/gate-fleet-renewal-plan.md#pilot-decisions) give each enrolled account a 30-day trial. A dedicated renewal earns 30 more days for 2^46 expected hashes, with seven days of grace after expiry. Renewal and enforcement are opt-in deployment settings.

Plan for Bright Builds to cover early hosting costs. Revisit service economics when usage is substantial enough to estimate costs from actual workloads.

### Solo reward policy

**Degen Pool v1.** On 1 January 2027 the operator approved the reward split including transaction fees. The 2.1% fee is a nod to Bitcoin’s 21 million BTC supply limit. See the [fee decision and market comparison](docs/research/2027-01-01-degen-pool-fees.md). [Destination approval and deployment](docs/hydrapool-dashboard-plan.md#payout-review-before-a-private-mainnet-window) remain separate decisions.

For every block found under this policy, pay **97.9% to the miner and 2.1% to the service** directly in the coinbase transaction. Apply one split to the available block reward, including transaction fees. The same terms apply throughout the session. Never switch to a time window in which the service receives the whole block.

#### Proposed rules for the public pool and dedicated sessions

- Publish the rate as a versioned policy, initially 210 basis points. Show both shares and destinations before mining. Require a valid miner payout address for split jobs.
- Keep each accepted policy fixed through renewals of the same Work Lease, reconnects and job changes. Offer a revised rate for new work only after disclosure and fresh acceptance. Never reprice work already performed.
- Calculate the service share in whole satoshis by rounding down and give the miner the remainder. For example, a reward of 320,000,000 satoshis pays 313,280,000 to the miner and 6,720,000 to the service.

## First journeys

### Work before email

[Follow a signup](ARCHITECTURE.md#from-work-to-an-account) from an anonymous challenge to a verified account. [M1](ROADMAP.md#m1-demonstrate-work-before-email) covers replay, delivery failures and concurrent recipients.

### Independent solo pool

[Pool admission](ARCHITECTURE.md#pool-admission) explains how the [Hydrapool v2.7.0 fork](docs/research/hydrapool-v27-solo-result.md) handles two independent miners. The Gate can use a signed split offer or the original zero-fee profile.

### Remote fleet and renewal

[Pair and observe two miners](ARCHITECTURE.md#from-one-miner-to-a-fleet), then [renew the whole account](ROADMAP.md#m3-renew-the-whole-account) with either device.

## Decisions still open

The [roadmap](ROADMAP.md) places each decision alongside the first milestone that needs it.

- How to handle users without a payout address and how ordinary miners will accept new terms on a headless device.
- How to link ordinary pool work to an account and set the work requirement for each earning path.
- How to recover accounts after passkey loss.
- Device transfer after revocation and production hosting limits.

## Design references

The Gate repository maintains the [ownership map](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/design/repository-ownership.md), [Worker Management design](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/design/v1-worker-management.md) and [Hydra solo profile](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/protocol/bwg-0.1-hydra-solo-integration.md). The [subscription design](ARCHITECTURE.md#subscriptions-and-payouts) explains how the hosted product would extend the current BWG defaults.
