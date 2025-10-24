# Branch Protection Setup Guide

This guide explains how to set up and configure branch protection for the bakerhq-security-hub repository.

## Overview

Branch protection rules help protect important branches by preventing force pushes, requiring pull request reviews before merging, and ensuring that required status checks pass before merging.

## Quick Setup

### 1. Navigate to Branch Protection Settings

1. Go to your repository on GitHub
2. Click on **Settings** → **Branches**
3. Under "Branch protection rules", click **Add rule**

### 2. Configure Branch Protection Rule

#### Branch Name Pattern
Enter the branch name pattern you want to protect:
- `main` - protects the main branch
- `master` - protects the master branch  
- `develop` - protects the develop branch
- `release/*` - protects all release branches

#### Recommended Protection Settings

##### Require Pull Request Reviews Before Merging
- ✅ **Enable this option**
- Set "Required number of approvals before merging" to: **1** (or more for critical branches)
- ✅ Dismiss stale pull request approvals when new commits are pushed
- ✅ Require review from Code Owners (uses the CODEOWNERS file)

##### Require Status Checks to Pass Before Merging
- ✅ **Enable this option**
- ✅ Require branches to be up to date before merging
- Select required status checks:
  - ✅ **Security Scan**
  - ✅ **Code Quality Check**
  - ✅ **Required Status Checks**

##### Require Conversation Resolution Before Merging
- ✅ **Enable this option** - Ensures all review comments are addressed

##### Require Signed Commits
- ✅ **Enable this option** (recommended for enhanced security)

##### Require Linear History
- ✅ **Enable this option** - Prevents merge commits and enforces rebasing

##### Include Administrators
- ⚠️ Consider enabling to apply rules to administrators as well

##### Restrict Who Can Push to Matching Branches
- Configure if you want to limit who can push directly to the branch
- Recommended: Restrict to specific users or teams only

##### Allow Force Pushes
- ❌ **Keep disabled** - Prevents history rewriting

##### Allow Deletions
- ❌ **Keep disabled** - Prevents branch deletion

### 3. Save Changes

Click **Create** or **Save changes** to apply the branch protection rule.

## What This Repository Provides

### GitHub Actions Workflow
The `.github/workflows/branch-protection.yml` file provides automated checks that run on:
- Pull requests to protected branches
- Pushes to protected branches

**Included Checks:**
1. **Security Scan** - Validates security requirements
2. **Code Quality Check** - Ensures code quality standards
3. **Required Status Checks** - Aggregates all checks

### CODEOWNERS File
The `.github/CODEOWNERS` file defines:
- Code ownership for different parts of the repository
- Required reviewers for specific file changes
- Security team review requirements for sensitive files

## Testing Branch Protection

After setting up branch protection:

1. **Create a test branch**
   ```bash
   git checkout -b test-branch-protection
   ```

2. **Make a change and push**
   ```bash
   echo "# Test" >> test.md
   git add test.md
   git commit -m "Test branch protection"
   git push origin test-branch-protection
   ```

3. **Create a pull request**
   - Go to GitHub and create a PR from your test branch to the protected branch
   - Verify that required status checks appear
   - Verify that you cannot merge until checks pass and reviews are approved

4. **Try to push directly** (should fail)
   ```bash
   git checkout main
   echo "# Direct push test" >> test.md
   git add test.md
   git commit -m "Direct push test"
   git push origin main
   ```
   This should fail with a message about branch protection rules.

## Troubleshooting

### Status Checks Not Appearing
- Ensure the workflow file is on the protected branch
- Check that the workflow has run at least once successfully
- Verify the workflow is triggered on the correct events

### Cannot Merge Even After Checks Pass
- Verify all required approvals are received
- Check that all conversations are resolved
- Ensure branch is up to date with the base branch

### Administrators Can Still Push Directly
- Enable "Include administrators" in the branch protection settings
- Note: This will apply rules to all users including admins

## Additional Resources

- [GitHub Branch Protection Documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/defining-the-mergeability-of-pull-requests/about-protected-branches)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [CODEOWNERS Documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

## Security Best Practices

1. **Always protect your main/master branch**
2. **Require at least one approval for production branches**
3. **Keep status checks up to date with security requirements**
4. **Regularly review and update CODEOWNERS**
5. **Use signed commits for enhanced security**
6. **Never allow force pushes or deletions on protected branches**
7. **Require conversation resolution to ensure all feedback is addressed**

## Summary

You now have:
- ✅ A GitHub Actions workflow for automated checks
- ✅ A CODEOWNERS file for required reviews
- ✅ Documentation for configuring branch protection rules
- ✅ Testing procedures to verify the setup

To complete the setup, follow the steps in the "Quick Setup" section above to configure branch protection rules in your GitHub repository settings.
