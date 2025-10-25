@echo off
echo ========================================
echo   🐳 QuizMaster Development Environment
echo ========================================
echo.

echo 🚀 Starting development environment...
echo.

echo 📦 Building and starting development services...
docker-compose -f docker-compose.dev.yml up --build -d

echo.
echo ⏳ Waiting for services to be ready...
timeout /t 20 /nobreak > nul

echo.
echo ✅ Development environment is ready!
echo.
echo 📋 Development URLs:
echo    • Frontend: http://localhost:4200 (Hot reload enabled)
echo    • Backend API: http://localhost:8080
echo    • Database: localhost:3306
echo.
echo 🔑 Demo Credentials:
echo    • Admin: admin@gmail.com / admin
echo    • User: Any email/password
echo.
echo 💡 Features:
echo    • Hot reload for Angular changes
echo    • Database persistence
echo    • Development logging enabled
echo.
echo 📊 Check status: docker-compose -f docker-compose.dev.yml ps
echo 📝 View logs: docker-compose -f docker-compose.dev.yml logs -f
echo 🛑 Stop: docker-compose -f docker-compose.dev.yml down
echo.
echo Press any key to view logs...
pause > nul

echo.
echo 📝 Showing development logs (Ctrl+C to exit):
docker-compose -f docker-compose.dev.yml logs -f