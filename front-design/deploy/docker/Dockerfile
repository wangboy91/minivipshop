# 使用官方镜像（如果网络正常）或网易镜像源
FROM nginx:alpine

# 如果官方镜像拉取失败，可以尝试以下镜像源：
# FROM hub-mirror.c.163.com/library/nginx:alpine
# FROM docker.mirrors.ustc.edu.cn/library/nginx:alpine

# 设置工作目录
WORKDIR /usr/share/nginx/html

# 复制网站文件到容器
COPY *.html ./
COPY styles ./styles/
COPY js ./js/

# 复制Nginx配置
COPY deploy/docker/nginx.conf /etc/nginx/conf.d/default.conf

# 设置正确的文件权限
RUN chmod -R 755 /usr/share/nginx/html

# 暴露端口
EXPOSE 80

# 启动Nginx
CMD ["nginx", "-g", "daemon off;"]