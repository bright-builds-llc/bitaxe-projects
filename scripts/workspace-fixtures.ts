// Review this list when the firmware vendor set or a Gate protocol version changes.
// Only these known public names may appear in failure reports.
export const fixtureProfiles = [
  {
    folder: "controller",
    profile: "bwg-worker-controller-0.4",
    files: [
      "budget-review-vectors.json",
      "difficulty-hint-vectors.json",
      "fixtures.json",
      "qualification-attempt-vectors.json",
      "restoration-qualification-vectors.json",
      "soak-allowance-vectors.json",
    ],
  },
  {
    folder: "deployment-trust",
    profile: "bwg-worker-deployment-trust-0.2",
    files: [
      "fixtures.json",
      "negative-cases.json",
      "renew-authorization.json",
      "renew-input.json",
      "signed-capability.json",
      "start-authorization.json",
      "start-input.json",
      "trust.json",
    ],
  },
  {
    folder: "onboarding",
    profile: "bwg-bitaxe-onboarding-0.2",
    files: ["settings-hmac-vectors.json"],
  },
  { folder: "possession", profile: "bwg-worker-possession-0.2", files: ["fixtures.json"] },
  {
    folder: "serial",
    profile: "bwg-worker-serial-0.2",
    files: ["fixtures.json", "integrity-vectors.json", "manifest.json"],
  },
] as const;
