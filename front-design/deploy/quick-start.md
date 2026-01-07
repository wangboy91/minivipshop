# 快速开始指南

## 选择部署方式

### 🚀 方式一：本地预览（推荐用于开发）

**适用场景**: 开发、测试、快速预览

```bash
# 1. 进入项目目录
cd xclubshop.com

# 2. 启动本地服务器
python3 server.py

# 3. 浏览器会自动打开 http://localhost:8000
```

**优势**:
- ✅ 无需安装Docker
- ✅ 启动速度快
- ✅ 修改代码后刷新即可看到效果
- ✅ 适合开发调试

### 🐳 方式二：Docker部署（推荐用于生产）

**适用场景**: 生产环境、服务器部署

#### 如果遇到网络问题，先配置镜像源：

**macOS/Linux:**
```bash
sudo mkdir -p /etc/docker
sudo tee /etc/docker/daemon.json > /dev/null << 'EOF'
{
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://hub-mirror.c.163.com"
  ]
}
EOF
sudo systemctl restart docker
```

**Windows Docker Desktop:**
在Docker Desktop设置中添加镜像源。

#### 然后部署：

```bash
# 1. 进入Docker目录
cd deploy/docker

# 2. 构建并启动
docker-compose up -d

# 3. 访问 http://localhost
```

## 故障排除

### Docker网络问题
如果遇到 "failed to resolve source metadata" 错误：

1. **配置镜像源**（见上方）
2. **使用国内镜像**：项目已配置阿里云镜像
3. **手动拉取镜像**：
   ```bash
   docker pull registry.cn-hangzhou.aliyuncs.com/library/nginx:alpine
   docker tag registry.cn-hangzhou.aliyuncs.com/library/nginx:alpine nginx:alpine
   ```

### 端口被占用
```bash
# 查看端口占用
lsof -i :8000  # 本地预览
lsof -i :80    # Docker部署

# 修改端口（如果需要）
# 本地预览：编辑server.py中的PORT变量
# Docker：编辑docker-compose.yml中的端口映射
```

## 功能测试

部署成功后，测试以下功能：

1. **首页**: 轮播图、分类展示
2. **语言切换**: 点击右上角语言按钮
3. **商品浏览**: 点击分类查看商品
4. **购物车**: 添加商品到购物车
5. **响应式**: 调整浏览器窗口大小测试

## 开发建议

1. **本地开发**: 使用 `python3 server.py`
2. **代码修改**: 直接编辑HTML/CSS/JS文件，刷新浏览器查看效果
3. **生产部署**: 使用Docker确保环境一致性
4. **版本控制**: 使用Git管理代码版本

## 下一步

- 📖 查看 [README.md](../../README.md) 了解项目详情
- 🚀 查看 [DEPLOYMENT.md](../DEPLOYMENT.md) 了解详细部署说明
- 🔧 查看 [docker-troubleshooting.md](docker-troubleshooting.md) 解决Docker问题