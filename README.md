# Bitaxe projects

<!-- bright-builds-rules-readme-badges:begin -->

<!-- Managed upstream by bright-builds-rules. If this badge block needs a fix, open an upstream PR or issue instead of editing the downstream managed block. Keep repo-local README content outside this managed badge block. -->

[![GitHub Stars](https://img.shields.io/github/stars/bright-builds-llc/bitaxe-projects)](https://github.com/bright-builds-llc/bitaxe-projects)
[![License](https://img.shields.io/github/license/bright-builds-llc/bitaxe-projects?style=flat-square)](./LICENSE)
[![Bright Builds: Rules](https://raw.githubusercontent.com/bright-builds-llc/bright-builds-rules/main/public/badges/bright-builds-rules-flat.svg)](https://github.com/bright-builds-llc/bright-builds-rules)

<!-- bright-builds-rules-readme-badges:end -->

This repository coordinates the open-source Bitcoin Work Gate, miner firmware, hosted fleet management, and an independently usable Bitcoin mining pool. It records product decisions and cross-repository acceptance tests. The services and firmware live in separate repositories.

## Ownership

| Repository                         | Responsibility                                                                              | Status            |
| ---------------------------------- | ------------------------------------------------------------------------------------------- | ----------------- |
| `bitaxe-projects`                  | Shared roadmap, integration scenarios and evidence of compatible versions                   | Coordination home |
| `bitaxe-turnstile-system`          | Bitcoin Work Gate (BWG), Gate Authority, browser SDK, Pool Adapter and conformance fixtures | Existing          |
| `bitaxe-esp-miner-c`               | Reference firmware, local device identity, work leases and restoration of ordinary mining   | Existing          |
| `bitaxe-worker-management`         | First hosted product, accounts, pairing, Device Relay, telemetry and account subscriptions  | Planned           |
| `bitcoin-solo-pool` (working name) | Standalone pool deployment, engine integration, payout policies and operational tests       | Proposed          |

Keep versioned interfaces and shared test fixtures with their producers. For each cross-repository change, link the owning tasks here and record the tested revisions, configuration, board and result together. A new firmware build needs its own evidence.

Publish source, build instructions, example configuration and reproducible tests wherever possible. Preserve upstream notices and document licenses per component. Use synthetic examples. Keep operator keys, private infrastructure settings and user records outside public repositories.

## Agreed product direction

- Offer one subscription per account covering its paired fleet. A single miner may perform the work. Every managed device requires separate proof of possession and explicit pairing.
- Require fresh work before sending the first signup email or creating an account.
- Support the modified Bitaxe firmware first. Define worker capabilities independently of board and vendor so a future Antminer implementation can use the same contracts. Stock Bitaxe firmware is outside the initial scope.
- Operate a pool that miners can use without a BWG account, management subscription or custom firmware. Disclose who receives potential rewards before the user starts work.

### Earning an account subscription

Start with dedicated mining sessions. Completing the required verified work earns service for the whole account even if the miner never finds a block. Later, let users opt in to earning service through ordinary mining on our pool. Keep anonymous pool use available. Count each unit of accepted work toward at most one subscription benefit.

Plan for Bright Builds to cover early hosting costs. Revisit service economics when usage is substantial enough to estimate costs from actual workloads.

### Solo reward policy

For every block found under the initial policy, pay **97.9% to the miner and 2.1% to the service** directly in the coinbase transaction. Apply one split to the available block reward, including transaction fees. The same terms apply throughout the session. Never switch to a time window in which the service receives the whole block.

#### Proposed rules for the public pool and dedicated sessions

- Publish the rate as a versioned policy, initially 210 basis points. Show both shares and destinations before mining. Require a valid miner payout address for split jobs.
- Keep each accepted policy fixed through renewals of the same Work Lease, reconnects and job changes. Offer a revised rate for new work only after disclosure and fresh acceptance. Never reprice work already performed.
- Calculate the service share in whole satoshis by rounding down and give the miner the remainder. For example, a reward of 320,000,000 satoshis pays 313,280,000 to the miner and 6,720,000 to the service.

## Proposed first journeys

### Work before email

1. Start an anonymous signup attempt. The management backend requests a challenge for one opaque action reference. The Gate receives no email address.
1. Show the work requirement, participating device, cancellation behavior and reward destinations. Only start mining after explicit consent. A Work Lease temporarily authorizes mining.
1. When the Gate Authority issues a Gate Pass, the lease ends and the miner returns to its previous state. Redeem the pass once to open a short-lived signup session bound to the same browser key.
1. Collect the email and bind the session to its first recipient. Queue one verification message. Deduplicate retries by action reference, limit sends per recipient and source, and require fresh work to change the recipient. Require provider idempotency before claiming exactly-once delivery.
1. Create the account only after verification. Require strong authentication and local device pairing before enabling remote control.

Test direct calls without work, expired sessions, concurrent submissions for different recipients and retries after delivery timeouts. No attempt may authorize a second recipient. Keep existing-account recovery separate.

### Independent solo pool

Offer a standard Stratum endpoint for ordinary miners. For gated work, route through the existing BWG Pool Adapter. The pool constructs and validates jobs and handles block submission. The adapter attributes accepted work to challenges. Ordinary mining and block submission must continue through a Gate outage.

The current Hydra test profile isolates one payout destination per instance with zero fees. Its job validator requires the full reward to go to that destination. Add a separately tested split profile. Before releasing work, verify both destinations and amounts against the accepted policy. Test two concurrent miners across reconnects, template changes and a rate change. Each must retain the agreed split even when a block is found immediately before or after the change.

### Remote fleet and renewal

Pair two miners, unplug USB, close the browser, and observe both from another network. Renew once with either miner and verify both remain covered. Replaying the same renewal must never extend the term twice. Local mining continues during outages and subscription lapses.

## Decisions still open

- How to handle users without a payout address and how ordinary miners will accept new terms on a headless device.
- How to link ordinary pool work to an account and set the work requirement for each earning path.
- Whether Hydra can support the chosen multi-user payout model with a small generic change or needs an alternative engine.
- The initial service term, renewal work requirement, grace period and telemetry retention.
- Hosting provider, public repository names and licenses for new components.

## Design references

The Gate repository maintains the [ownership map](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/design/repository-ownership.md), [Worker Management design](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/design/v1-worker-management.md) and [Hydra solo profile](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/protocol/bwg-0.1-hydra-solo-integration.md). This plan adds a coordination home and proposes independent pool operations. The existing BWG policy defers recurring billing, so introducing renewal requires an explicit policy decision.
