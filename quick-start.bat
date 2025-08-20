@echo off
echo ===============================================
echo E-COMMERCE APPLICATION QUICK START
echo ===============================================
echo.

echo [1/5] Checking Oracle Database Services...
net start | findstr Oracle >nul
if %errorlevel% equ 0 (
    echo ✓ Oracle services are running
) else (
    echo ✗ Oracle services not running. Starting...
    net start OracleServiceXE
    net start OracleXETNSListener
)

echo.
echo [2/5] Checking Backend Directory...
if exist "ecommerce-backend\pom.xml" (
    echo ✓ Backend directory found
) else (
    echo ✗ Backend directory not found! Please ensure you're in the correct location.
    pause
    exit /b 1
)

echo.
echo [3/5] Checking Frontend Directory...
if exist "ecommerce-admin\package.json" (
    echo ✓ Frontend directory found
) else (
    echo ✗ Frontend directory not found! Please ensure you're in the correct location.
    pause
    exit /b 1
)

echo.
echo [4/5] Installing Frontend Dependencies...
cd ecommerce-admin
call npm install
if %errorlevel% neq 0 (
    echo ✗ Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo [5/5] Setup Complete! 
echo.
echo ===============================================
echo NEXT STEPS:
echo ===============================================
echo.
echo 1. Set up Oracle Database (see COMPLETE_SETUP_GUIDE.md)
echo    - Connect as system/root
echo    - Run: CREATE USER ecommerce IDENTIFIED BY root123;
echo    - Run: GRANT CONNECT, RESOURCE, DBA TO ecommerce;
echo.
echo 2. Start Backend (new terminal):
echo    cd ecommerce-backend
echo    .\mvnw.cmd spring-boot:run
echo.
echo 3. Start Frontend (new terminal):
echo    cd ecommerce-admin  
echo    ng serve
echo.
echo 4. Open browser: http://localhost:4200
echo.
echo For detailed instructions, see COMPLETE_SETUP_GUIDE.md
echo ===============================================
pause
