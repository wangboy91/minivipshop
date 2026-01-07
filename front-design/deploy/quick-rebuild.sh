#!/bin/bash

# XClub 电商网站超快速重新打包脚本（适用于代码修改后）
# 使用方法: ./deploy/quick-rebuild.sh

echo "⚡ 快速重新打包 XClub 电商网站..."

# 进入 Docker 目录
cd "$(dirname "$0")/docker" || exit 1

# 一键重启
docker-compose down && docker-compose build --no-cache && docker-compose up -d

echo "✅ 快速部署完成！访问: http://localhost:8800"