@echo off
echo ========================================
echo    🔍 Docker Container Diagnostics
echo ========================================
echo.

echo 1. Checking all running containers...
docker ps
echo.

echo 2. Checking frontend-only containers specifically...
docker-compose -f docker-compose.frontend-only.yml ps
echo.

echo 3. Checking container logs...
docker-compose -f docker-compose.frontend-only.yml logs --tail=20
echo.

echo 4. Checking Docker system info...
docker system df
echo.

echo 5. Checking network connectivity...
curl -I http://localhost 2>nul
if %errorlevel% equ 0 (
    echo ✅ Application is responding at http://localhost
) else (
    echo ❌ No response from http://localhost
)
echo.

echo 6. Checking port usage...
netstat -an | findstr ":80 "
echo.

echo 7. Docker Desktop status...
docker version
echo.

echo ========================================
echo    📋 Summary
echo ========================================
echo.
echo If you see containers above, they are running.
echo If not, try these commands:
echo.
echo • Restart: docker-compose -f docker-compose.frontend-only.yml restart
echo • Rebuild: docker-compose -f docker-compose.frontend-only.yml up --build -d
echo • Stop/Start: docker-compose -f docker-compose.frontend-only.yml down
echo              docker-compose -f docker-compose.frontend-only.yml up -d
echo.
echo Press any key to exit...
pause > nul