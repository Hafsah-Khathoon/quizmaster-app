@echo off
echo ========================================
echo    🧪 Docker Environment Test
echo ========================================
echo.

echo 🔍 Testing Docker installation...
docker --version
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed or not running
    echo Please install Docker Desktop and make sure it's running
    pause
    exit /b 1
)

echo.
echo 🔍 Testing Docker Compose...
docker-compose --version
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not available
    pause
    exit /b 1
)

echo.
echo 🔍 Testing Docker daemon...
docker ps > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker daemon is not running
    echo Please start Docker Desktop
    pause
    exit /b 1
)

echo.
echo 🔍 Checking available ports...
netstat -an | findstr ":80 " > nul
if %errorlevel% equ 0 (
    echo ⚠️  Port 80 is already in use
    echo You may need to stop other web servers
)

netstat -an | findstr ":8080 " > nul
if %errorlevel% equ 0 (
    echo ⚠️  Port 8080 is already in use
    echo You may need to stop other applications
)

netstat -an | findstr ":3306 " > nul
if %errorlevel% equ 0 (
    echo ⚠️  Port 3306 is already in use
    echo You may need to stop MySQL or other database services
)

echo.
echo 🔍 Checking project files...
if not exist "docker-compose.yml" (
    echo ❌ docker-compose.yml not found
    echo Please make sure you're in the correct project directory
    pause
    exit /b 1
)

if not exist "quizuiweb\Dockerfile" (
    echo ❌ Frontend Dockerfile not found
    pause
    exit /b 1
)

if not exist "quizserver\Dockerfile" (
    echo ❌ Backend Dockerfile not found
    pause
    exit /b 1
)

echo.
echo ✅ All tests passed!
echo.
echo 🚀 Ready to start QuizMaster with Docker!
echo.
echo Next steps:
echo   1. Run: docker-start.bat
echo   2. Wait 2-3 minutes for services to start
echo   3. Open: http://localhost
echo.
echo Press any key to continue...
pause > nul