@echo off
REM Development setup script for Virtual Event Management Platform (Windows)

echo 🚀 Setting up Virtual Event Management Platform...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Copy environment file
if not exist .env (
    echo 📝 Creating environment file...
    copy .env.example .env
    echo ⚠️  Please edit .env file with your email configuration
)

REM Run tests
echo 🧪 Running tests...
call npm test

if %errorlevel% equ 0 (
    echo ✅ All tests passed!
    echo.
    echo 🎉 Setup complete! You can now:
    echo    • Start development server: npm run dev
    echo    • Start production server: npm start
    echo    • Run tests: npm test
    echo.
    echo 📖 Check README.md for API documentation
    echo 🔧 Check DEVELOPMENT.md for development guide
) else (
    echo ❌ Tests failed. Please check the error messages above.
    exit /b 1
)

pause
