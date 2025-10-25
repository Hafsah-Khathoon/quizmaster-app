@echo off
echo ========================================
echo    🧠 QuizMaster Application Startup
echo ========================================
echo.

echo 🚀 Starting Frontend Only (Backend Optional)...
echo.

echo 📦 Installing dependencies...
cd quizuiweb
call npm install

echo 🌐 Starting Angular development server...
start "QuizMaster Frontend" cmd /k "echo ========================================= && echo    🧠 QuizMaster Frontend Server && echo ========================================= && echo. && echo 🌐 Server: http://localhost:4200 && echo 🔑 Admin: admin@gmail.com / admin && echo 👤 User: Any email/password && echo. && ng serve"

echo.
echo ✅ Frontend starting on http://localhost:4200
echo.
echo 📋 Quick Access URLs:
echo    • Home: http://localhost:4200
echo    • Login: http://localhost:4200/login  
echo    • Admin: http://localhost:4200/admin/quizzes
echo.
echo 🔑 Demo Credentials:
echo    • Admin: admin@gmail.com / admin
echo    • User: Any email and password (3+ chars)
echo.
echo 💡 Note: App works without backend using mock data!
echo.
echo Press any key to exit...
pause > nul











