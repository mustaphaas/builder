#!/bin/bash

# KanoProc GitHub Connection Script
echo "🔗 Connecting KanoProc repository to GitHub..."

# Check if repository URL is provided
if [ $# -eq 0 ]; then
    echo "❌ Please provide the GitHub repository URL"
    echo "Usage: ./connect-github.sh https://github.com/USERNAME/REPO_NAME.git"
    echo ""
    echo "Example: ./connect-github.sh https://github.com/mustapha-aliyu/kano-proc-platform.git"
    exit 1
fi

REPO_URL=$1

# Validate URL format
if [[ ! $REPO_URL =~ ^https://github\.com/.+/.+\.git$ ]]; then
    echo "❌ Invalid GitHub repository URL format"
    echo "Expected format: https://github.com/USERNAME/REPO_NAME.git"
    exit 1
fi

# Check if Git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not initialized. Run ./setup-git.sh first"
    exit 1
fi

# Check if files are committed
if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
    echo "❌ No commits found. Run ./setup-git.sh first"
    exit 1
fi

# Check if remote already exists
if git remote get-url origin >/dev/null 2>&1; then
    echo "⚠️ Remote 'origin' already exists. Updating..."
    git remote set-url origin "$REPO_URL"
else
    echo "➕ Adding remote origin..."
    git remote add origin "$REPO_URL"
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
if git push -u origin main; then
    echo ""
    echo "🎉 Successfully connected to GitHub!"
    echo ""
    echo "📊 Repository Information:"
    echo "   📍 URL: $REPO_URL"
    echo "   🌿 Branch: main"
    echo "   📦 Files: $(git ls-files | wc -l) tracked files"
    echo "   💾 Commits: $(git rev-list --count HEAD) total commits"
    echo ""
    echo "🌐 Your KanoProc platform is now available at:"
    echo "   ${REPO_URL%.git}"
    echo ""
    echo "🔧 Repository includes:"
    echo "   ✅ Complete e-procurement platform"
    echo "   ✅ Firebase backend setup"
    echo "   ✅ Multi-language support (EN/HA)"
    echo "   ✅ AI-powered dashboard mockup"
    echo "   ✅ Comprehensive documentation"
    echo "   ✅ Setup and deployment guides"
    echo ""
    echo "📚 Next steps:"
    echo "   1. Set up Firebase project (see FIREBASE_STEP_BY_STEP_SETUP.md)"
    echo "   2. Configure environment variables (.env)"
    echo "   3. Deploy to Firebase Hosting"
    echo "   4. Start development: npm run dev"
else
    echo ""
    echo "❌ Failed to push to GitHub"
    echo ""
    echo "🔍 Possible issues:"
    echo "   1. Repository doesn't exist on GitHub"
    echo "   2. No push permissions to the repository"
    echo "   3. Network connectivity issues"
    echo ""
    echo "💡 Solutions:"
    echo "   1. Create the repository on GitHub first"
    echo "   2. Check your GitHub authentication"
    echo "   3. Verify the repository URL is correct"
fi
