@echo off
echo ========================================
echo  🐳 QuizMaster Frontend-Only Docker
echo ========================================
echo.

echo 🚀 Starting QuizMaster Frontend (Mock Data)...
echo.

echo 📦 Building and starting frontend...
docker-compose -f docker-compose.frontend-only.yml up --build -d

echo.
echo ⏳ Waiting for frontend to be ready...
timeout /t 15 /nobreak > nul

echo.
echo ✅ QuizMaster Frontend is ready!
echo.
echo 📋 Service URLs:
echo    • Frontend: http://localhost
echo.
echo 🔑 Demo Credentials:
echo    • Admin: admin@gmail.com / admin
echo    • User: Any email/password
echo.
echo 💡 Features:
echo    • Full UI with mock data
echo    • No backend required
echo    • All quiz features work
echo    • Responsive design
echo.
echo 📊 Check status: docker-compose -f docker-compose.frontend-only.yml ps
echo 📝 View logs: docker-compose -f docker-compose.frontend-only.yml logs -f
echo 🛑 Stop: docker-compose -f docker-compose.frontend-only.yml down
echo.
echo Press any key to view logs...
pause > nul

echo.
echo 📝 Showing frontend logs (Ctrl+C to exit):
docker-compose -f docker-compose.frontend-only.yml logs -f