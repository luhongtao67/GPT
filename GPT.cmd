@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动全球运营指挥中心，浏览器会自动打开...
if not exist node_modules (
  echo 首次运行，正在安装依赖，请稍候...
  npm.cmd install
  if errorlevel 1 (
    echo 依赖安装失败，请检查网络后重试。
    pause
    exit /b 1
  )
)
npm.cmd run dev -- --open
pause
