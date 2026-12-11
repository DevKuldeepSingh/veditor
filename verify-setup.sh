#!/bin/bash

echo "🔍 Verifying Visual Coding Scratch Setup..."
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm installed: $NPM_VERSION"
else
    echo "❌ npm not found"
    exit 1
fi

# Check project structure
echo ""
echo "📁 Checking project structure..."

FILES=(
    "package.json"
    "tsconfig.json"
    "App.tsx"
    "src/components/MainScreen.tsx"
    "src/store/index.ts"
    "src/engine/AnimationEngine.ts"
    "src/types/index.ts"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file missing"
    fi
done

echo ""
echo "📚 Documentation files:"
DOCS=("README.md" "SETUP.md" "IMPLEMENTATION_GUIDE.md" "PROJECT_SUMMARY.md")

for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo "✅ $doc"
    else
        echo "❌ $doc missing"
    fi
done

echo ""
echo "🎯 Next steps:"
echo "1. Run: npm install"
echo "2. Run: npm start"
echo "3. Press 'i' for iOS or 'a' for Android"
echo ""
echo "📖 Read SETUP.md for detailed instructions"
