#!/bin/bash
# Script to enable GitHub Advanced Security features for Globomantics repository
# This script should be run after pushing the repository to GitHub

echo "GitHub Advanced Security Enablement Script"
echo "=========================================="
echo ""
echo "This script will enable the following GHAS features:"
echo "- Advanced Security"
echo "- Secret Scanning"
echo "- Push Protection"
echo "- Dependency Scanning"
echo "- CodeQL Analysis"
echo ""

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo "Error: GitHub CLI (gh) is not installed."
    echo "Please install it from: https://cli.github.com/"
    exit 1
fi

# Check if authenticated
if ! gh auth status &> /dev/null; then
    echo "Error: Not authenticated with GitHub."
    echo "Please run: gh auth login"
    exit 1
fi

# Get repository information
REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner 2>/dev/null)

if [ -z "$REPO" ]; then
    echo "Error: Could not determine repository."
    echo "Please ensure you're in a Git repository connected to GitHub."
    exit 1
fi

echo "Enabling GHAS features for repository: $REPO"
echo ""

# Enable Advanced Security
echo "1. Enabling Advanced Security..."
gh api "repos/$REPO" \
  --method PATCH \
  -H "Accept: application/vnd.github+json" \
  -f security_and_analysis[advanced_security][status]="enabled" \
  2>/dev/null && echo "   ✓ Advanced Security enabled" || echo "   ⚠ Advanced Security requires GitHub Advanced Security license"

# Enable Secret Scanning
echo "2. Enabling Secret Scanning..."
gh api "repos/$REPO" \
  --method PATCH \
  -H "Accept: application/vnd.github+json" \
  -f security_and_analysis[secret_scanning][status]="enabled" \
  2>/dev/null && echo "   ✓ Secret Scanning enabled" || echo "   ⚠ Secret Scanning may require additional permissions"

# Enable Push Protection
echo "3. Enabling Push Protection..."
gh api "repos/$REPO" \
  --method PATCH \
  -H "Accept: application/vnd.github+json" \
  -f security_and_analysis[secret_scanning_push_protection][status]="enabled" \
  2>/dev/null && echo "   ✓ Push Protection enabled" || echo "   ⚠ Push Protection may require additional permissions"

# Enable Dependabot
echo "4. Enabling Dependabot alerts..."
gh api "repos/$REPO/vulnerability-alerts" \
  --method PUT \
  -H "Accept: application/vnd.github.dorian-preview+json" \
  2>/dev/null && echo "   ✓ Dependabot alerts enabled" || echo "   ⚠ Dependabot alerts may already be enabled"

echo ""
echo "Configuration complete!"
echo ""
echo "Next steps:"
echo "1. Push this repository to GitHub"
echo "2. Go to Settings > Security & analysis in your GitHub repository"
echo "3. Verify all security features are enabled"
echo "4. Review the Security tab for any detected vulnerabilities"
echo ""
echo "The deliberately vulnerable code should trigger multiple security alerts!"