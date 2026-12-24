# Ecosystem architecture

[Home](README.md) · [Roadmap](ROADMAP.md) · [Cross-repository work](ORCHESTRATION.md) · [Compatibility](docs/compatibility.md)

The first hosted product is a fleet dashboard. A Relying Service is a backend that accepts a Gate Pass for one protected action. A user can earn access to the dashboard, mine on the public pool without an account, or complete a Bitcoin Work Gate (BWG) challenge for another website. These uses share mining infrastructure. Each has its own authorization and failure behavior.

## Where requests go

The pilot uses private AWS staging with separate entry points for ordinary miners and Gate workers. Ordinary miners can use Hydrapool without a Gate account.

```mermaid
flowchart LR
    Browse["Browser"] -->|Account and dashboard| App["Worker Management"]
    App -->|Request challenge| Gate["Gate Authority"]
    Site["Other relying backend"] -->|Request challenge| Gate
    Browse <-->|BWG progress and pass| Gate
    Browse <-->|Local USB| Device["Reference miner"]
    Device <-->|Outbound session| Relay["Device Relay"]
    Relay <--> App
    Device -->|Challenge Stratum| Adapter["Pool Adapter"]
    Adapter <-->|Sessions and accepted work| Gate
    Adapter --> Pool["Pool engine"]
    Miner["Ordinary miner"] -->|Public Stratum| Pool
    Pool <-->|Templates and blocks| Node["Bitcoin Core"]
```

An ordinary miner needs the pool and its node. A gated miner also needs the adapter and Authority. Once enrolled, a device can report to the dashboard with USB disconnected and the browser closed. The management service never sits between the pool and Bitcoin Core.

## Who owns each decision

| Owner                                                                                                                     | Publishes or implements                                                                                                                  | Boundary                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [bitaxe-projects](README.md)                                                                                              | Cross-repository milestones, acceptance scenarios and tested revision sets                                                               | No runtime dependency. Link to contracts and evidence at their source.                                              |
| [bitaxe-turnstile-system](https://github.com/bright-builds-llc/bitaxe-turnstile-system)                                   | BWG specifications, Authority, browser SDK, reference Relying Service, Worker Controller contracts, Pool Adapter and conformance vectors | Verifies work and issues passes. Receives an opaque action reference. The relying backend keeps the action payload. |
| [bitaxe-esp-miner-c](https://github.com/bright-builds-llc/bitaxe-esp-miner-c)                                             | Reference firmware, signed leases, TLS, outbound relay and restoration                                                                   | Keeps keys, controls and thermal safety local.                                                                      |
| [bitaxe-worker-management](https://github.com/bright-builds-llc/bitaxe-worker-management)                                 | Signup grants, accounts, pairing, telemetry, alerts and dashboard                                                                        | Stores recipient data separately from the Gate. Renewal is future work.                                             |
| [hydrapool](https://github.com/bright-builds-llc/hydrapool) and [p2poolv2](https://github.com/bright-builds-llc/p2poolv2) | Operator application, payout construction, independent checks and block submission                                                       | The adapter associates work with challenges. Ordinary pool use survives Gate failure.                               |
| [bitaxe-infrastructure](https://github.com/bright-builds-llc/bitaxe-infrastructure)                                       | Private AWS hosts, certificates, ingress, builds and rehearsals                                                                          | Each network has separate storage, credentials and hosts.                                                           |

The [Gate ownership map](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/design/repository-ownership.md) and [firmware decision](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/adr/0105-reference-firmware-is-the-c-fork-of-esp-miner.md) remain authoritative for existing components. The Rust firmware is historical. Keep the original Gate integration fixtures reproducible if standalone pool work moves to a separate repository. Agree on the source of each shared engine patch before moving it.

## Interfaces to keep stable

| Participants                               | Contract                                                                                                                                              | Change to test together                                                  |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Relying backend, Authority and browser SDK | [BWG/0.1 OpenAPI](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/openapi/bwg-0.1.json)                                        | Action binding, progress, pass issuance and redemption outcomes          |
| Browser and reference firmware             | [Worker Serial 0.2](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/protocol/bwg-worker-serial-0.2.md) and Controller 0.4 | Possession, lease limits, cancellation and restoration                   |
| Authority and Pool Adapter                 | [Pool Adapter v1 Protobuf](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/proto/bwg/pool_adapter/v1/pool_adapter.proto)       | Session creation, renewal, disconnect and redelivery of accepted work    |
| Miner, adapter and pool                    | [Stratum V1 proxy](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/protocol/bwg-0.1-stratum-v1-proxy.md)                  | Session isolation, assigned targets and accepted shares across a new job |
| Device Relay and managed worker            | [Relay Protobuf](https://github.com/bright-builds-llc/bitaxe-worker-management/blob/main/relay.proto)                                                 | Verify pairing, challenge response, sequence, reconnect and revocation.  |

## From work to an account

The first protected action opens a signup session. Email verification and device pairing are separate steps. This uses the existing [pass and action model](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/contexts/proof-of-work-gating/CONTEXT.md) with a new management-owned action.

1. **Request.** The browser creates a temporary claimant key. The Gate reference Relying Service requests a challenge against an opaque action reference. No email is collected yet.
1. **Consent.** Show the requirement, selected worker, limits, reward destinations and cancellation behavior. With explicit consent, the controller starts a bounded Work Lease. The miner preserves its prior mining or paused state.
1. **Credit.** The miner sends work through the Pool Adapter. The Authority deduplicates accepted events and credits expected hashes from assigned targets. Telemetry and elapsed time can inform estimates only.
1. **Redemption.** The Relying Service consumes the pass with fresh proof of key possession and persists the pending action. Its worker sends only the reference and claimant key thumbprint to the private management callback. Retries use that same reference. The browser checks the outcome before opening signup.
1. **Registration.** Prove possession of the same key again to open the ten-minute signup session. Atomically bind the first recipient and queue one verification message. A recipient change needs fresh work. Create an account only after verification. Require a passkey before pairing.

Test the provider's retry behavior before claiming exactly-once email delivery. If delivery is ambiguous, reconcile the existing request before sending another. Proof of work establishes effort. It gives no authority over a miner and makes no claim about a person's identity.

## From one miner to a fleet

**Pairing.** Use fresh strong authentication, such as a passkey, and explicit local confirmation of each device's possession proof. Issue a revocable Owner Grant per device. Account recovery, device reclamation and renewal have distinct effects. Reclaiming one miner cannot recover the previous owner's account or history.

**Observation.** Each client opens an authenticated outbound WebSocket over TLS. The dashboard shows stale samples after 45 seconds and opens an offline incident after five minutes. It retains one-minute history for 24 hours and optional hourly averages for 30 days. See the [management guide](https://github.com/bright-builds-llc/bitaxe-worker-management#device-pairing-and-monitoring) for exports, alerts and revocation limits.

**Control.** Deliver read-only monitoring first. Then add identify, rename, pause and resume with command-specific authorization, expiry and acknowledgements. Reject expired commands after reconnect. Keep tuning, thermal policy, credentials, factory reset and local recovery on the device. Remote challenge dispatch needs fresh consent and a capability scoped to that challenge.

**Portability.** USB is the initial Bitaxe transport. Describe capabilities independently of vendor, expose only supported operations and run the applicable conformance vectors for each implementation. Another Stratum miner can contribute work without implementing pairing, restoration or telemetry. A future managed Antminer would need to demonstrate each capability it advertises.

## Subscriptions and payouts

The [product policy](README.md#agreed-product-direction) defines the split and earning paths. Management records one entitlement per account. A new renewal action extends it once, even if the backend restarts. One miner can cover the fleet. The first implementation needs one worker per challenge. Success depends on verified work even when no block is found.

| Path                    | What service records                                              | What happens to mining                                                           |
| ----------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Dedicated renewal first | One action reference, policy, verified outcome and resulting term | A bounded lease ends and restores the previous state.                            |
| Ordinary pool use       | No account association by default                                 | Public Stratum works independently of management.                                |
| Later opt-in earning    | An explicit account link and deduplicated work records            | Ordinary mining continues. Exclude challenge work and previously counted events. |

Recurring service work extends the [current BWG defaults](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/design/v1-policy-defaults.md). The [pilot policy](docs/gate-fleet-renewal-plan.md#pilot-decisions) fixes the threshold and term. Management stores a single receipt per intent and adds 30 days to the later of current expiry and accepted redemption time. Keep successful actions separate from any future credit balance. A signup pass cannot pay for a renewal.

### Pool admission

The [tested Hydra profile](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/protocol/bwg-0.1-hydra-solo-integration.md) isolates one payout identity per instance. Its [job admission checks](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/protocol/bwg-0.1-mainnet-job-admission.md) require the entire reward to go to that identity. Changing a percentage in the dashboard cannot implement split payouts.

The signed Hydrapool profile binds the network, endpoint, service address and rate into an offer revision. The claimant commits the miner destination. The pool checks the candidate before releasing the job, and the adapter verifies the coinbase outputs before forwarding it. At 210 basis points, the service receives the floor of 2.1% of the total reward with fees. The miner receives the remainder. Separate listeners let an old policy drain while accepting new sessions.

## Deployment and outages

Start with the existing local rehearsal. For a hosted pilot, keep the Authority and Pool Adapter on one host under the [loopback gRPC contract](https://github.com/bright-builds-llc/bitaxe-turnstile-system/blob/main/docs/adr/0113-the-pool-adapter-is-its-own-process-behind-a-loopback-grpc-boundary.md). Keep their databases and credentials separate. Use distinct persistence for management redemption and outcomes. Never join Gate accounting to management tables. Plan authenticated encrypted transport before separating the loopback peers across hosts.

Expose only the intended web, relay and mining endpoints. Keep node RPC, databases and signing material private. Choose the hosting provider after measuring the pilot. Record exact artifacts and migration versions per environment, rehearse restore and rollback, and expose build provenance in the dashboard.

| Failure                           | Expected behavior                                                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Browser closes or a lease expires | Stop challenge mining and restore the baseline. Require fresh admission before another start.                                                                                   |
| Gate or adapter outage            | Withhold unverified progress. Retry recorded events without duplicate credit. Ordinary pool mining and block submission continue.                                               |
| Pool or node cannot admit a job   | Withhold that job. Never silently switch destinations or terms.                                                                                                                 |
| Relay outage or access revocation | Mark telemetry stale, reject unauthorized commands and leave local controls usable.                                                                                             |
| Subscription lapses               | Keep local mining, revocation, account access and renewal available. Pause new samples, device alerts and pairing after grace. Preserve existing pairings and retained exports. |
