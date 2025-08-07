#!/bin/bash

# KanoProc Git Repository Setup Script
echo "🚀 Setting up Git repository for KanoProc platform..."

# Check if Git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Initialize Git repository if not already initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
else
    echo "✅ Git repository already initialized"
fi

# Configure Git user (optional - user can set their own)
echo "⚙️ Configuring Git settings..."
echo "Please enter your GitHub username:"
read -r GITHUB_USERNAME
echo "Please enter your email:"
read -r GITHUB_EMAIL

git config user.name "$GITHUB_USERNAME"
git config user.email "$GITHUB_EMAIL"

# Add all files to Git
echo "📦 Adding files to Git..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: KanoProc E-Procurement Platform

✨ Features:
- Complete e-procurement platform for Kano State
- Multi-language support (English/Hausa)
- Firebase backend with real-time data
- AI-powered procurement intelligence mockup
- Responsive design with modern UI
- Comprehensive authentication and authorization
- Real-time tender management and bidding
- Contract tracking with milestone management
- Audit trails and compliance features

🛠️ Tech Stack:
- React 18 + TypeScript + Vite
- Firebase (Firestore, Auth, Storage, Hosting)
- TailwindCSS 3 + Radix UI
- Multi-language i18n support

🚀 Ready for deployment with complete documentation"

# Set up main branch
echo "🌿 Setting up main branch..."
git branch -M main

# Instructions for GitHub setup
echo ""
echo "🎉 Git repository setup complete!"
echo ""
echo "📋 Next steps to connect with GitHub:"
echo "1. Go to https://github.com/new"
echo "2. Create a new repository named: kano-proc-platform"
echo "3. Don't initialize with README (we already have one)"
echo "4. Copy the repository URL (e.g., https://github.com/$GITHUB_USERNAME/kano-proc-platform.git)"
echo "5. Run these commands:"
echo ""
echo "   git remote add origin https://github.com/$GITHUB_USERNAME/kano-proc-platform.git"
echo "   git push -u origin main"
echo ""
echo "🔗 Or use the quick setup command:"
echo "   ./connect-github.sh https://github.com/$GITHUB_USERNAME/kano-proc-platform.git"
echo ""
echo "✅ Your local repository is ready with:"
echo "   - Complete project files"
echo "   - Proper .gitignore"
echo "   - Comprehensive README.md"
echo "   - Initial commit with full project history"
