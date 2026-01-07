# Docker 部署文件说明

## 文件结构

```
deploy/
├── docker/
│   ├── Dockerfile          # Docker镜像构建文件
│   ├── nginx.conf         # Nginx配置文件
│   └── docker-compose.yml # Docker Compose配置
└── README.md              # 本文件
```

## 快速部署

### 开发环境
```bash
cd deploy/docker
docker-compose up -d
```

### 生产环境
```bash
# 构建生产镜像
docker build -f deploy/docker/Dockerfile -t xclubshop:prod .

# 运行生产容器
docker run -d \
  -p 80:80 \
  --name xclubshop-prod \
  --restart unless-stopped \
  xclubshop:prod
```

## 配置说明

### Dockerfile
- 基于 `nginx:alpine` 轻量级镜像
- 复制网站文件到 `/usr/share/nginx/html`
- 使用自定义 Nginx 配置

### nginx.conf
- 启用 Gzip 压缩
- 配置静态文件缓存
- 添加安全头部
- 支持单页应用路由

### docker-compose.yml
- 简化的容器编排
- 端口映射 80:80
- 自动重启策略
- 开发时文件挂载

## 自定义配置

### 修改端口
```yaml
# docker-compose.yml
ports:
  - "8080:80"  # 改为8080端口
```

### 添加环境变量
```yaml
# docker-compose.yml
environment:
  - NODE_ENV=production
  - API_URL=https://api.example.com
```

### 数据持久化
```yaml
# docker-compose.yml
volumes:
  - ./data:/usr/share/nginx/html/data
  - ./logs:/var/log/nginx
```

## 监控和维护

### 查看日志
```bash
docker-compose logs -f
```

### 更新部署
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### 备份数据
```bash
docker run --rm -v xclubshop_data:/data -v $(pwd):/backup alpine tar czf /backup/backup.tar.gz /data