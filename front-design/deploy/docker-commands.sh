#!/bin/bash

# XClub Docker 常用命令集合
# 使用方法: ./deploy/docker-commands.sh [命令]

DOCKER_DIR="$(dirname "$0")/docker"

case "$1" in
    "build"|"rebuild")
        echo "🔨 重新构建..."
        cd "$DOCKER_DIR" && docker-compose down && docker-compose build --no-cache && docker-compose up -d
        ;;
    "start")
        echo "🚀 启动服务..."
        cd "$DOCKER_DIR" && docker-compose up -d
        ;;
    "stop")
        echo "🛑 停止服务..."
        cd "$DOCKER_DIR" && docker-compose down
        ;;
    "restart")
        echo "🔄 重启服务..."
        cd "$DOCKER_DIR" && docker-compose restart
        ;;
    "logs")
        echo "📋 查看日志..."
        cd "$DOCKER_DIR" && docker-compose logs -f
        ;;
    "status"|"ps")
        echo "📊 容器状态..."
        cd "$DOCKER_DIR" && docker-compose ps
        ;;
    "shell")
        echo "🐚 进入容器..."
        cd "$DOCKER_DIR" && docker-compose exec xclubshop sh
        ;;
    "clean")
        echo "🧹 清理容器和镜像..."
        cd "$DOCKER_DIR" && docker-compose down --rmi all --volumes
        ;;
    *)
        echo "XClub Docker 管理脚本"
        echo ""
        echo "使用方法: $0 [命令]"
        echo ""
        echo "可用命令:"
        echo "  build     - 重新构建并启动"
        echo "  start     - 启动服务"
        echo "  stop      - 停止服务"
        echo "  restart   - 重启服务"
        echo "  logs      - 查看日志"
        echo "  status    - 查看容器状态"
        echo "  shell     - 进入容器"
        echo "  clean     - 清理所有容器和镜像"
        echo ""
        echo "示例:"
        echo "  $0 build     # 重新打包"
        echo "  $0 logs      # 查看日志"
        echo "  $0 status    # 查看状态"
        ;;
esac