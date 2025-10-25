@echo off
echo ========================================
echo    🐳 QuizMaster Docker Deployment
echo ========================================
echo.

echo 🚀 Starting QuizMaster application with Docker...
echo.

echo 📦 Building and starting all services...
docker-compose up --build -d

echo.
echo ⏳ Waiting for services to be ready...
timeout /t 30 /nobreak > nul

echo.
echo ✅ QuizMaster is starting up!
echo.
echo 📋 Service URLs:
echo    • Frontend: http://localhost
echo    • Backend API: http://localhost:8080
echo    • Database: localhost:3306
echo.
echo 🔑 Demo Credentials:
echo    • Admin: admin@gmail.com / admin
echo    • User: user@gmail.com / user
echo.
echo 📊 Check status with: docker-compose ps
echo 📝 View logs with: docker-compose logs -f
echo 🛑 Stop with: docker-compose down
echo.
echo Press any key to view logs...
pause > nul

echo.
echo 📝 Showing application logs (Ctrl+C to exit):
docker-compose logs -f