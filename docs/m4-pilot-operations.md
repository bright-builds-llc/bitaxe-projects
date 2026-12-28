# M4 private pilot operations

[Qualification status](m4-qualification.md) · [Failure drills](m4-hosted-pilot-plan.md#4-prove-recovery-before-inviting-anyone) · [Supervised board procedure](m3-supervised-acceptance.md)

**Use for internal rehearsals only.** External enrollment is closed. Keep mainnet, cellular tests, device commands and ordinary-mining subscription credits disabled. This is an operating checklist and draft participant disclosure. It does not approve any release, promise availability or authorize contacting participants.

## Before scheduling

The release operator owns deployment, monitoring, incident coordination and shutdown. The person watching the hardware can stop the run at any time. Put the operator’s name, private support address, supervised time window, stop authority, escalation channel and recovery owner in the private session record. Never publish personal contact details or device identities in the release manifest. An unassigned role blocks an external session.

- [ ] Record the reviewed candidate, exact rollback builds, clock agreement, expected test endpoints, policy and proof that the ordinary pool and Gate test backend are isolated.
- [ ] Check the monthly budget and actual AWS usage. The 50%, 80% and 100% thresholds on $150 correspond to $75, $120 and $150. Investigate coverage at the first alert, reforecast before further work at the second and defer additional paid runtime at the last pending an owner decision. Verify the shutdown timer independently.
- [ ] Confirm a recoverable backup, tested keys, source release, retention and deletion policy, and a supported account recovery method. Start with temporary test mail and disposable owners. A synthetic auth session cannot stand in for native passkey or serial approval.
- [ ] Keep inbound access closed until the permitted addresses and routes are verified. Stop for any unexpected destination or listener, unclear recovery point, changed terms, operator absence, display or cooling fault, or revocation mismatch.

## What the participant should see

> This pilot tests remote monitoring. You choose whether to start each mining session. Your miner will use electricity and produce heat. Only use a device you control, keep power and cooling connected, and stay nearby.
>
> Dedicated test work temporarily replaces your local mining job. Both destinations are test addresses. The test split is 97.9% to the miner and 2.1% to the service with no other pool fee. These jobs do not pay bitcoin. Review both destinations, the work target and the stop conditions before pressing Start. Cancel to end the session and allow cooldown before checking that your previous state has returned.
>
> Signup work authorizes one email verification. After verification and passkey enrollment, the trial lasts 30 days. A separate completed renewal adds 30 days for all your paired miners. You keep unused time when renewing early. Difficulty and hashrate affect the time required. A partial session does not extend access.
>
> When enforcement is enabled, seven days of grace follow expiry. After grace, we pause new monitoring history and device alerts. Local mining remains under your control. You can sign in with an existing passkey, export retained history, renew or revoke a device. Check the existing receipt after a lost response before repeating work.

Have the owner confirm the selected device and terms in the actual interface. Stop if the job differs from the displayed offer. Document whether the session was software-only or supervised hardware, and whether enforcement was enabled.

## Data handling and support

| Data                          | Operator procedure                                                                                                                                                                                                                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Signup, email and credentials | Gate receives an opaque action reference and claimant binding. Keep email, verification data and passkey records in management. Never request an email code, private key or recovery secret in an incident report.                                                                                     |
| Device identity and telemetry | Pair each device explicitly. Report stale data after 45 seconds and an offline incident after five minutes plus scheduler delay. Keep minute history for 24 hours and optional hourly history for 30 days. Treat missing measurements as unavailable.                                                  |
| Revocation                    | Require authenticated confirmation. Revocation removes that device’s current reading, sample history, activity, device alerts and pending device mail. Retain the revoked identity to prevent reconnection. Use only disposable identities for destructive tests.                                      |
| Service commitments           | Preserve consumed grants, revocations, receipts, action outcomes and mail acknowledgements across recovery. Do not equate device revocation with deletion of the entire account. Before external enrollment, publish the retention periods and deletion process for account records, logs and backups. |
| Support and export            | Give the participant a private contact and a way to request closure. Export only their retained data. Keep raw incident details private. Share only counts, redacted times, versions, digests and outcomes in project evidence.                                                                        |

The current pilot uses one passkey. If it is lost, do not substitute an email or device proof for ownership of the account. Hold account changes and escalate to the recovery owner. Before external admission, require a tested recovery option such as a second registered passkey, plus a way to remove the lost credential and invalidate its sessions. Independently verify that a replacement device cannot inherit another owner’s history.

## Close or recover

1. Block new starts and close unneeded ingress. Allow outstanding leases to stop safely. Confirm local settings, cooldown, pairing and device state independently of stale telemetry.
1. Reconcile pending submissions, actions, receipt times and mail. If the provider’s outcome is unknown, hold the send. Retain a schema-compatible receiver until delivery is settled.
1. Restore only verified copies in isolation. Compare the cutoff with independent commitment records. Keep callbacks, sessions and sends disabled if any accepted action or revocation cannot be accounted for.
1. Check both fleet isolation and independent mining again. Verify private endpoints remain inaccessible. Remove the temporary route, close all inbound grants, withdraw temporary DNS and confirm compute is parked.
1. Record the first failure, corrective action, known limitations and person responsible for follow-up. Do not start another owner session until the affected checks pass again.
