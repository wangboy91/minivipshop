#!/usr/bin/env python3
"""
XClub电商网站本地预览服务器
使用方法: python3 server.py
然后在浏览器中访问 http://localhost:8000
"""

import http.server
import socketserver
import webbrowser
import os
import sys
import time

# 设置端口
PORT = 8000

# 确保在正确的目录中运行
if not os.path.exists('index.html'):
    print("错误: 请在包含index.html的目录中运行此脚本")
    sys.exit(1)

# 创建HTTP请求处理器（强制无缓存模式）
class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 强制禁用所有缓存，确保每次都能看到最新内容
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        
        # 添加CORS头部以支持本地开发
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_GET(self):
        # 为HTML文件添加时间戳参数，强制浏览器重新加载
        if self.path.endswith('.html') or self.path == '/':
            # 添加时间戳参数避免缓存
            timestamp = str(int(time.time()))
            if '?' in self.path:
                self.path += '&_t=' + timestamp
            else:
                self.path += '?_t=' + timestamp
        
        super().do_GET()
    
    def log_message(self, format, *args):
        # 自定义日志格式
        print(f"[{self.log_date_time_string()}] {format % args}")

def main():
    try:
        # 创建服务器
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            print(f"🚀 XClub电商网站本地预览服务器启动成功!")
            print(f"📍 服务器地址: http://localhost:{PORT}")
            print(f"⚠️  按 Ctrl+C 停止服务器")
            print("-" * 50)
            
            # 自动打开浏览器
            try:
                webbrowser.open(f'http://localhost:{PORT}')
                print("✅ 已自动打开浏览器")
            except:
                print("⚠️  无法自动打开浏览器，请手动访问上述地址")
            
            print("-" * 50)
            print("💡 提示:")
            print("   - 修改代码后刷新浏览器即可看到效果")
            print("   - 生产部署请使用: cd deploy/docker && docker-compose up -d")
            print("-" * 50)
            
            # 启动服务器
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 服务器已停止")
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ 错误: 端口 {PORT} 已被占用")
            print("请尝试关闭其他使用该端口的程序，或修改PORT变量使用其他端口")
        else:
            print(f"❌ 启动服务器时出错: {e}")

if __name__ == "__main__":
    main()