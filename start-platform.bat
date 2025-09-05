@echo off
echo 🚀 Starting EktaLang Learning Platform...
echo.

echo 📦 Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"

echo ⏳ Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo 🎨 Starting Frontend Server...
start "Frontend Server" cmd /k "npm run dev"

echo ⏳ Waiting for frontend to start...
timeout /t 8 /nobreak > nul

echo.
echo ✅ Platform is starting up!
echo.
echo 🌐 Access your platform at:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:3001
echo.
echo 📱 Features available:
echo    • Enhanced Layout with Sidebar & Footer
echo    • Multi-Role Authentication (Student/Teacher/Admin)
echo    • Real Code Transpiler (No Demo Mode)
echo    • Responsive Design (Mobile/Tablet/Desktop)
echo    • Smooth Animations with Framer Motion
echo    • Dark/Light Theme Toggle
echo.
echo 👨‍💻 Developed by: Md Shamim Hossain
echo.
echo Press any key to exit...
pause > nul
