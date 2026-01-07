# XClub 游戏充值平台

一个现代化的响应式电商网站，专门销售游戏会员卡、积分兑换和充值服务，支持中英文切换。

## 功能特性

### 🌐 多语言支持
- 中文/英文切换
- 完整的界面翻译
- 本地化的商品信息

### 📱 响应式设计
- 适配桌面、平板、手机
- 现代化的UI设计
- 流畅的用户体验

### 🛍️ 完整的购物流程
- **首页**: 轮播图、分类展示、热门商品
- **商品分类**: 筛选、排序、分页
- **商品详情**: 图片展示、套餐选择、评价
- **购物车**: 商品管理、优惠券、充值方式选择
- **结账**: 信息填写、支付方式选择
- **支付**: 多种支付方式、安全支付

### 🎨 现代化界面
- 简洁优雅的设计
- 平滑的动画效果
- 直观的交互体验

## 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **样式**: 响应式CSS Grid/Flexbox
- **图标**: Font Awesome
- **本地存储**: LocalStorage, SessionStorage

## 项目结构

```
xclubshop.com/
├── index.html          # 首页
├── category.html       # 商品分类页
├── product.html        # 商品详情页
├── cart.html          # 购物车页
├── checkout.html      # 结账页
├── payment.html       # 支付页
├── styles/            # 样式文件
│   ├── main.css       # 主样式
│   ├── components.css # 组件样式
│   ├── pages.css      # 页面样式
│   ├── cart.css       # 购物车样式
│   └── payment.css    # 支付样式
├── js/                # JavaScript文件
│   ├── main.js        # 主要功能
│   ├── language.js    # 语言切换
│   ├── category.js    # 分类页功能
│   ├── product.js     # 商品详情功能
│   ├── cart.js        # 购物车功能
│   ├── checkout.js    # 结账功能
│   └── payment.js     # 支付功能
├── server.py          # 本地开发服务器
└── README.md          # 项目说明
```

## 快速开始

### 本地预览（开发推荐）

1. 确保已安装 Python 3
2. 在项目根目录运行：
   ```bash
   python3 server.py
   ```
   或者运行
    ```bash
   pkill -f "python3.*server.py"; python3 server.py
    ```
3. 浏览器会自动打开 http://localhost:8000

### 生产部署（Docker）

1. 确保已安装 Docker 和 Docker Compose
2. 在项目根目录运行：
   ```bash
   cd deploy/docker
   docker-compose up -d
   ```
3. 浏览器访问 http://localhost
+++++++ REPLACE</div>
</replace_in_file>

<replace_in_file id="mf0jdrirk6h5pbhjiweuhdybdbewimk11">
<path>README.md</path>
<diff>------- SEARCH
### 部署
1. 将所有文件上传到Web服务器
2. 确保服务器支持静态文件访问
3. 配置正确的MIME类型
=======
### 部署
使用 Docker 进行生产部署：

```bash
# 构建生产镜像
docker build -f deploy/docker/Dockerfile -t xclubshop:latest .

# 运行生产容器
docker run -d -p 80:80 --name xclubshop-prod xclubshop:latest
```

详细部署说明请参考 [DEPLOYMENT.md](DEPLOYMENT.md)

## 主要功能说明

### 语言切换
- 点击右上角的语言按钮切换中英文
- 自动保存用户的语言偏好
- 所有页面内容实时切换

### 商品浏览
- 首页展示热门商品和分类
- 分类页面支持筛选和排序
- 商品详情页展示完整信息

### 购物车管理
- 添加/删除商品
- 修改商品数量
- 应用优惠券
- 计算手续费

### 结账流程
- 填写充值信息
- 选择充值方式
- 选择支付方式
- 订单确认

### 支付处理
- 支持多种支付方式
- 安全的支付流程
- 支付状态反馈

## 自定义配置

### 修改商品数据
编辑 `js/main.js` 中的商品数据：

```javascript
const products = [
    {
        id: 1,
        name: { zh: '商品名称', en: 'Product Name' },
        price: 299,
        // ... 其他属性
    }
];
```

### 修改样式
- 主要颜色配置在 `styles/main.css` 的 `:root` 部分
- 响应式断点可在各CSS文件中调整
- 组件样式在 `styles/components.css` 中

### 添加新语言
在 `js/language.js` 的 `translations` 对象中添加新语言：

```javascript
const translations = {
    zh: { /* 中文翻译 */ },
    en: { /* 英文翻译 */ },
    fr: { /* 法文翻译 */ }
};
```

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 开发说明

### 本地开发
1. 修改代码后刷新浏览器即可看到效果
2. 使用浏览器开发者工具调试
3. 建议使用现代代码编辑器如VS Code

### 部署
1. 将所有文件上传到Web服务器
2. 确保服务器支持静态文件访问
3. 配置正确的MIME类型

## 许可证

MIT License - 可自由使用和修改

## 联系方式

如有问题或建议，请联系开发团队。