# Branch Protection Quick Start Checklist

Use this checklist to complete your branch protection setup.

## ☐ Step 1: Review Documentation
- [ ] Read `README.md` for an overview
- [ ] Review `BRANCH_PROTECTION_SETUP.md` for detailed instructions
- [ ] Check `SETUP_COMPLETE.md` for what has been created

## ☐ Step 2: Access Repository Settings
- [ ] Navigate to your repository on GitHub
- [ ] Click on **Settings** (requires admin access)
- [ ] Go to **Branches** in the left sidebar

## ☐ Step 3: Create Branch Protection Rule for 'main'
- [ ] Click **"Add rule"** under "Branch protection rules"
- [ ] Enter branch name pattern: `main`
- [ ] Configure the following settings:

### Pull Request Settings
- [ ] ✅ Require a pull request before merging
- [ ] Set required approvals to: `1` (or more)
- [ ] ✅ Dismiss stale pull request approvals when new commits are pushed
- [ ] ✅ Require review from Code Owners

### Status Checks
- [ ] ✅ Require status checks to pass before merging
- [ ] ✅ Require branches to be up to date before merging
- [ ] Select required status checks:
  - [ ] Security Scan
  - [ ] Code Quality Check
  - [ ] Required Status Checks

**Note:** Status checks will only appear after the workflow has run at least once. If you don't see them:
1. Merge this PR first
2. The workflow will run
3. Then return to configure status checks

### Additional Settings
- [ ] ✅ Require conversation resolution before merging
- [ ] ✅ Require signed commits (recommended)
- [ ] ✅ Require linear history
- [ ] Consider: ✅ Include administrators

### Restrictions
- [ ] ❌ Do not allow force pushes
- [ ] ❌ Do not allow deletions

- [ ] Click **"Create"** to save the rule

## ☐ Step 4: Create Additional Branch Protection Rules (Optional)
If you have other branches to protect:

### For 'develop' branch:
- [ ] Repeat Step 3 with branch name pattern: `develop`

### For 'master' branch (if applicable):
- [ ] Repeat Step 3 with branch name pattern: `master`

### For release branches:
- [ ] Create rule with pattern: `release/*`
- [ ] Consider requiring 2 approvals for releases

## ☐ Step 5: Update CODEOWNERS (If Needed)
- [ ] Open `.github/CODEOWNERS`
- [ ] Replace `@bakercapinc-design/security-team` with your actual team/usernames
- [ ] Add specific owners for different directories if needed
- [ ] Commit and push changes

## ☐ Step 6: Test Branch Protection
- [ ] Create a test branch:
  ```bash
  git checkout -b test-branch-protection
  echo "# Test" >> test.md
  git add test.md
  git commit -m "Test branch protection"
  git push origin test-branch-protection
  ```

- [ ] Create a pull request to the protected branch
- [ ] Verify the following:
  - [ ] GitHub Actions workflow runs automatically
  - [ ] Status checks appear on the PR
  - [ ] Cannot merge until checks pass
  - [ ] Review is required before merging
  - [ ] CODEOWNERS are automatically added as reviewers

- [ ] Try to push directly to protected branch (should fail):
  ```bash
  git checkout main
  git pull origin main
  echo "# Direct push" >> test.md
  git add test.md
  git commit -m "Test direct push"
  git push origin main
  ```
  - [ ] Verify you get an error about branch protection

## ☐ Step 7: Clean Up
- [ ] Delete test branch after verification
- [ ] Remove test files created during testing

## ☐ Step 8: Document and Communicate
- [ ] Share `BRANCH_PROTECTION_SETUP.md` with your team
- [ ] Communicate the new workflow requirements
- [ ] Ensure team members understand:
  - All changes require pull requests
  - Reviews are mandatory
  - Status checks must pass
  - Direct pushes are blocked

## Troubleshooting

### Problem: Status checks don't appear in the dropdown
**Solution:** 
1. Merge this PR first to add the workflow to your main branch
2. The workflow needs to run at least once
3. Then return to branch protection settings to select the checks

### Problem: CODEOWNERS not requesting reviews
**Solution:**
1. Ensure CODEOWNERS file is in `.github/CODEOWNERS`
2. Verify team/user names are correct (start with @)
3. Check that "Require review from Code Owners" is enabled
4. File must be on the protected branch

### Problem: Cannot merge even with passing checks
**Solution:**
1. Ensure all required approvals are received
2. Check that all review comments are resolved
3. Verify branch is up to date with base branch
4. Check if there are additional restrictions configured

## Success! 🎉

When you see:
- ✅ Green status checks on pull requests
- 🔒 Lock icon next to protected branch names
- ⛔ Error messages when trying to push directly
- 📝 Automatic reviewer assignments
- 🚫 Disabled merge button until requirements met

Your branch protection is working correctly!

---

## Need Help?

Refer to:
- `BRANCH_PROTECTION_SETUP.md` - Full setup guide with detailed explanations
- `README.md` - Repository overview
- `.github/branch-protection-config.md` - Configuration reference
- [GitHub Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/defining-the-mergeability-of-pull-requests/about-protected-branches)
