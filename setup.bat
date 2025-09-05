@echo off
echo 🚀 Setting up EktaLang Learning Platform...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..

REM Create environment file
echo ⚙️  Setting up environment variables...
if not exist backend\.env (
    copy backend\env.example backend\.env
    echo ✅ Created backend\.env file. Please edit it with your configuration.
) else (
    echo ✅ backend\.env already exists.
)

REM Create necessary directories
echo 📁 Creating necessary directories...
if not exist backend\temp mkdir backend\temp
if not exist backend\uploads mkdir backend\uploads

echo.
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Edit backend\.env with your MongoDB URI and JWT secret
echo 2. Start MongoDB (if not already running)
echo 3. Run 'npm run dev:full' to start both frontend and backend
echo 4. Open http://localhost:3000 in your browser
echo.
echo Happy coding with EktaLang! 🚀
pause
