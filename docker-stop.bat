@echo off
echo ========================================
echo     🐳 Stopping QuizMaster Docker
echo ========================================
echo.

echo 🛑 Stopping all QuizMaster services...
echo.

echo 📦 Stopping production services...
docker-compose down

echo 📦 Stopping development services...
docker-compose -f docker-compose.dev.yml down

echo.
echo ✅ All QuizMaster services stopped!
echo.
echo 💡 To remove all data (including database):
echo    docker-compose down -v
echo.
echo 🧹 To clean up unused Docker resources:
echo    docker system prune -f
echo.
echo Press any key to exit...
pause > nul