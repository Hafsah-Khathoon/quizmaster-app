@echo off
echo ========================================
echo   🐳 QuizMaster Simple Docker Setup
echo ========================================
echo.

echo 🚀 Starting QuizMaster (Backend + Frontend, No MySQL)...
echo.

echo 📦 Building and starting services...
docker-compose -f docker-compose.simple.yml up --build -d

echo.
echo ⏳ Waiting for services to be ready...
timeout /t 20 /nobreak > nul

echo.
echo ✅ QuizMaster Simple is starting up!
echo.
echo 📋 Service URLs:
echo    • Frontend: http://localhost
echo    • Backend API: http://localhost:8080
echo    • H2 Database Console: http://localhost:8080/h2-console
echo.
echo 🔑 Demo Credentials:
echo    • Admin: admin@gmail.com / admin
echo    • User: Any email/password
echo.
echo 💡 Note: Uses H2 in-memory database (data resets on restart)
echo.
echo 📊 Check status: docker-compose -f docker-compose.simple.yml ps
echo 📝 View logs: docker-compose -f docker-compose.simple.yml logs -f
echo 🛑 Stop: docker-compose -f docker-compose.simple.yml down
echo.
echo Press any key to view logs...
pause > nul

echo.
echo 📝 Showing application logs (Ctrl+C to exit):
docker-compose -f docker-compose.simple.yml logs -f