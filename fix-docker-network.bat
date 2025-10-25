@echo off
echo ========================================
echo    🔧 Docker Network Troubleshooting
echo ========================================
echo.

echo 🔍 Diagnosing Docker network issues...
echo.

echo 1. Checking Docker daemon status...
docker info > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker daemon is not running
    echo Please start Docker Desktop
    pause
    exit /b 1
)
echo ✅ Docker daemon is running

echo.
echo 2. Testing Docker Hub connectivity...
docker pull hello-world > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Cannot connect to Docker Hub
    echo This might be a network/firewall issue
) else (
    echo ✅ Docker Hub connectivity works
)

echo.
echo 3. Checking DNS resolution...
nslookup docker.io > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ DNS resolution issues detected
) else (
    echo ✅ DNS resolution works
)

echo.
echo 🔧 Potential fixes:
echo.
echo Option 1: Restart Docker Desktop
echo   - Right-click Docker Desktop tray icon
echo   - Select "Restart Docker Desktop"
echo   - Wait for it to fully restart
echo.
echo Option 2: Change Docker DNS settings
echo   - Open Docker Desktop Settings
echo   - Go to "Docker Engine"
echo   - Add: "dns": ["8.8.8.8", "8.8.4.4"]
echo   - Apply and Restart
echo.
echo Option 3: Use alternative images
echo   - Run: docker-start-simple.bat (no MySQL)
echo   - Or: docker-start-frontend-only.bat (frontend only)
echo.
echo Option 4: Check Windows Firewall/Antivirus
echo   - Temporarily disable Windows Firewall
echo   - Check if antivirus is blocking Docker
echo.
echo Press any key to continue...
pause > nul