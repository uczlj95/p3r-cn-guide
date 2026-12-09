@echo off
chcp 65001 >nul 2>&1
pushd "%~dp0"

where npm.cmd >nul 2>&1
if errorlevel 1 goto no_node

if not exist "node_modules\html2canvas\dist\html2canvas.min.js" (
  echo 首次启动，正在安装依赖，需要联网……
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 goto install_failed
)

call npm.cmd run build
if errorlevel 1 goto build_failed

node start-local.mjs
if errorlevel 1 pause
popd
exit /b 0

:no_node
echo 请先安装 Node.js 22.13 或更高版本：https://nodejs.org
pause
popd
exit /b 1

:install_failed
echo 依赖安装失败，请检查网络后重试。
pause
popd
exit /b 1

:build_failed
echo 构建失败，请把上面的报错信息反馈到仓库 Issue。
pause
popd
exit /b 1
