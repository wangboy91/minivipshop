#!/bin/bash

# XClub 电商网站快速重新打包脚本
# 使用方法: ./deploy/rebuild.sh

echo "🚀 开始重新打包 XClub 电商网站..."

# 进入 Docker 目录
cd "$(dirname "$0")/docker" || exit 1

echo "📦 停止现有容器..."
docker-compose down

echo "🔨 重新构建镜像（无缓存）..."
docker-compose build --no-cache

echo "🚀 启动新容器..."
docker-compose up -d

echo "⏳ 等待容器启动..."
sleep 3

echo "✅ 部署完成！"
echo "🌐 访问地址: http://localhost:8800"
echo "📊 查看日志: docker-compose logs -f"
echo "🛑 停止服务: docker-compose down"

# 检查容器状态
echo ""
echo "📋 容器状态:"
docker-compose ps

echo ""
echo "🎉 XClub 电商网站已成功重新部署！"