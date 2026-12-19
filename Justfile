default:
    @just --list

# Show local checkouts, tracking branches and cached default-branch drift.
status:
    @bun --no-env-file --no-install scripts/workspace.ts status

# Check the workspace and prerequisites without installing or starting anything.
doctor:
    @bun --no-env-file --no-install scripts/workspace.ts doctor
