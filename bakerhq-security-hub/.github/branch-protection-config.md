# Branch Protection Configuration Template

This file provides a reference configuration for branch protection rules.
Note: Branch protection rules are configured through the GitHub web interface,
not through configuration files. This template serves as documentation.

## Recommended Configuration for Main Branch

### Branch name pattern
```
main
```

### Protect matching branches

#### Require a pull request before merging
- [x] Require approvals: 1
- [x] Dismiss stale pull request approvals when new commits are pushed
- [x] Require review from Code Owners
- [ ] Restrict who can dismiss pull request reviews (optional)
- [x] Require approval of the most recent reviewable push

#### Require status checks to pass before merging
- [x] Require branches to be up to date before merging

**Required status checks:**
- Security Scan
- Code Quality Check
- Required Status Checks

#### Require conversation resolution before merging
- [x] Enabled

#### Require signed commits
- [x] Enabled (recommended)

#### Require linear history
- [x] Enabled (prevents merge commits)

#### Require deployments to succeed before merging
- [ ] Not applicable by default

#### Lock branch
- [ ] Not recommended for active development branches

#### Do not allow bypassing the above settings
- [x] Include administrators (recommended for strict enforcement)

#### Restrict who can push to matching branches
- [ ] Configure based on your team structure
- Recommended: Only allow specific users/teams or disable direct pushes

#### Allow force pushes
- [ ] Disabled (do not allow)

#### Allow deletions
- [ ] Disabled (do not allow)

---

## Configuration for Development Branch

### Branch name pattern
```
develop
```

### Protect matching branches

#### Require a pull request before merging
- [x] Require approvals: 1
- [x] Dismiss stale pull request approvals when new commits are pushed
- [x] Require review from Code Owners

#### Require status checks to pass before merging
- [x] Require branches to be up to date before merging

**Required status checks:**
- Security Scan
- Code Quality Check
- Required Status Checks

#### Require conversation resolution before merging
- [x] Enabled

#### Allow force pushes
- [ ] Disabled

#### Allow deletions
- [ ] Disabled

---

## Configuration for Release Branches

### Branch name pattern
```
release/*
```

### Protect matching branches

#### Require a pull request before merging
- [x] Require approvals: 2 (stricter for releases)
- [x] Dismiss stale pull request approvals when new commits are pushed
- [x] Require review from Code Owners

#### Require status checks to pass before merging
- [x] Require branches to be up to date before merging

**Required status checks:**
- Security Scan
- Code Quality Check
- Required Status Checks

#### Require signed commits
- [x] Enabled

#### Allow force pushes
- [ ] Disabled

#### Allow deletions
- [ ] Disabled

---

## Notes

1. These configurations should be applied through:
   Repository Settings → Branches → Branch protection rules

2. You must have admin access to the repository to configure branch protection rules

3. Required status checks must exist before they can be selected
   - Push code to the branch first to trigger the workflow
   - Then the checks will appear in the dropdown

4. Adjust the number of required approvals based on your team size and workflow

5. For CODEOWNERS to work, the file must be in one of these locations:
   - Root directory: `/CODEOWNERS`
   - `.github/` directory: `/.github/CODEOWNERS`
   - `docs/` directory: `/docs/CODEOWNERS`

## Testing

After configuration, test by:
1. Creating a new branch
2. Making changes
3. Opening a pull request
4. Verifying that required checks run
5. Verifying that direct pushes to protected branches are blocked
