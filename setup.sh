#!/bin/bash
# Development setup script for Virtual Event Management Platform

echo "🚀 Setting up Virtual Event Management Platform..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Copy environment file
if [ ! -f .env ]; then
    echo "📝 Creating environment file..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your email configuration"
fi

# Run tests
echo "🧪 Running tests..."
npm test

if [ $? -eq 0 ]; then
    echo "✅ All tests passed!"
    echo ""
    echo "🎉 Setup complete! You can now:"
    echo "   • Start development server: npm run dev"
    echo "   • Start production server: npm start"
    echo "   • Run tests: npm test"
    echo ""
    echo "📖 Check README.md for API documentation"
    echo "🔧 Check DEVELOPMENT.md for development guide"
else
    echo "❌ Tests failed. Please check the error messages above."
    exit 1
fi
