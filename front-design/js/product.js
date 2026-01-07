//  商品详情页功能
let currentProduct = null;
let selectedColor = null;
let selectedSize = null;
let selectedQuantity = 1;
let currentImageIndex = 0;

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeProductPage();
});

// 初始化商品详情页
function initializeProductPage() {
    // 获取商品ID
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProductDetails(productId);
    } else {
        // 如果没有商品ID，重定向到分类页面
        window.location.href = 'category.html';
    }
    
    setupProductEventListeners();
}

// 设置事件监听器
function setupProductEventListeners() {
    // 数量控制
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const quantityInput = document.getElementById('quantity');
    
    if (minusBtn) {
        minusBtn.addEventListener('click', function() {
            if (selectedQuantity > 1) {
                selectedQuantity--;
                if (quantityInput) quantityInput.value = selectedQuantity;
            }
        });
    }
    
    if (plusBtn) {
        plusBtn.addEventListener('click', function() {
            if (selectedQuantity < 10) {
                selectedQuantity++;
                if (quantityInput) quantityInput.value = selectedQuantity;
            }
        });
    }
    
    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            const value = parseInt(this.value);
            if (value >= 1 && value <= 10) {
                selectedQuantity = value;
            } else {
                this.value = selectedQuantity;
            }
        });
    }
    
    // 标签页切换
    const tabHeaders = document.querySelectorAll('.tab-header');
    tabHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    // 缩略图点击
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            switchMainImage(index);
        });
    });
}

// 加载商品详情
function loadProductDetails(productId) {
    // 从main.js中获取商品数据
    if (typeof getProductById === 'function') {
        currentProduct = getProductById(productId);
    } else {
        // 如果getProductById函数不存在，直接从products数组中查找
        const products = [
            {
                id: 1,
                name: { zh: '公司内容管理系统 - 企业版', en: 'Enterprise Content Management System' },
                price: 499.99,
                originalPrice: 699.99,
                image: null,
                color: '#667eea',
                category: 'cms',
                rating: 4.8,
                reviews: 2156,
                systemType: 'enterprise',
                duration: '终身授权',
                benefits: ['多站点管理', '高级权限控制', '自定义工作流', '企业级支持'],
                description: { 
                    zh: '专业的企业级内容管理系统，支持多站点管理、高级权限控制和自定义工作流。',
                    en: 'Professional enterprise-level content management system with multi-site management, advanced permission control and custom workflows.'
                },
                colors: ['default'],
                sizes: ['企业版']
            },
            {
                id: 2,
                name: { zh: '博客系统 - 专业版', en: 'Professional Blog System' },
                price: 199.99,
                originalPrice: 299.99,
                image: null,
                color: '#764ba2',
                category: 'blog',
                rating: 4.9,
                reviews: 3421,
                systemType: 'professional',
                features: ['SEO优化', '响应式设计', '多语言支持', '社交媒体集成'],
                description: { 
                    zh: '功能强大的专业博客系统，内置SEO优化、响应式设计和多语言支持。',
                    en: 'Powerful professional blog system with built-in SEO optimization, responsive design and multi-language support.'
                },
                colors: ['default'],
                sizes: ['专业版']
            },
            {
                id: 3,
                name: { zh: '商城后台系统 - 旗舰版', en: 'Flagship E-commerce Backend System' },
                price: 899.99,
                originalPrice: 1199.99,
                image: null,
                color: '#3498db',
                category: 'ecommerce',
                rating: 4.7,
                reviews: 1876,
                systemType: 'flagship',
                duration: '终身授权',
                rewards: ['多商户支持', '库存管理', '订单处理', '数据分析'],
                description: { 
                    zh: '完整的商城后台管理系统，支持多商户、库存管理、订单处理和数据分析。',
                    en: 'Complete e-commerce backend management system with multi-vendor support, inventory management, order processing and data analysis.'
                },
                colors: ['default'],
                sizes: ['旗舰版']
            },
            {
                id: 4,
                name: { zh: '商城APP模板 - 高级版', en: 'Advanced E-commerce App Template' },
                price: 299.99,
                originalPrice: 399.99,
                image: null,
                color: '#8e44ad',
                category: 'mobile',
                rating: 4.6,
                reviews: 2890,
                systemType: 'advanced',
                features: ['原生性能', '推送通知', '支付集成', '用户管理'],
                description: { 
                    zh: '高质量的商城APP模板，具备原生性能、推送通知和完整的支付集成。',
                    en: 'High-quality e-commerce app template with native performance, push notifications and complete payment integration.'
                },
                colors: ['default'],
                sizes: ['高级版']
            },
            {
                id: 5,
                name: { zh: '软件服务套件 - 完整版', en: 'Complete Software Service Suite' },
                price: 1499.99,
                originalPrice: 1999.99,
                image: null,
                color: '#27ae60',
                category: 'suite',
                rating: 4.8,
                reviews: 1654,
                systemType: 'complete',
                contents: ['所有系统集成', '技术支持', '定期更新', '定制开发'],
                description: { 
                    zh: '完整的软件服务套件，包含所有系统集成、技术支持和定制开发服务。',
                    en: 'Complete software service suite including all system integrations, technical support and custom development services.'
                },
                colors: ['default'],
                sizes: ['完整版']
            },
            {
                id: 6,
                name: { zh: '企业解决方案 - 定制版', en: 'Custom Enterprise Solution' },
                price: 2999.99,
                originalPrice: 3999.99,
                image: null,
                color: '#5571d6',
                category: 'enterprise',
                rating: 4.9,
                reviews: 4521,
                systemType: 'custom',
                features: ['个性化定制', '专属支持', '培训服务', '持续维护'],
                description: { 
                    zh: '个性化定制的企业解决方案，提供专属支持、培训服务和持续维护。',
                    en: 'Personalized custom enterprise solution with dedicated support, training services and continuous maintenance.'
                },
                colors: ['default'],
                sizes: ['定制版']
            }
        ];
        
        currentProduct = products.find(p => p.id === productId);
    }
    
    if (!currentProduct) {
        window.location.href = 'category.html';
        return;
    }
    
    // 设置默认选择
    selectedColor = currentProduct.colors ? currentProduct.colors[0] : 'default';
    selectedSize = currentProduct.sizes ? currentProduct.sizes[0] : getTranslation('package-basic');
    
    // 渲染商品信息
    renderProductDetails();
    
    // 加载相关商品
    loadRelatedProducts();
    
    // 更新面包屑
    updateBreadcrumb();
}

// 渲染商品详情
function renderProductDetails() {
    if (!currentProduct) return;
    
    const productName = currentProduct.name[currentLanguage] || currentProduct.name.zh;
    const productDesc = currentProduct.description[currentLanguage] || currentProduct.description.zh;
    
    // 更新商品标题
    const titleElement = document.getElementById('product-title');
    if (titleElement) {
        titleElement.textContent = productName;
    }
    
    // 更新价格
    const priceElement = document.getElementById('product-price');
    const originalPriceElement = document.getElementById('original-price');
    
    if (priceElement) {
        priceElement.textContent = `$${currentProduct.price}`;
    }
    
    if (originalPriceElement && currentProduct.originalPrice > currentProduct.price) {
        originalPriceElement.textContent = `$${currentProduct.originalPrice}`;
        originalPriceElement.style.display = 'inline';
        
        // 显示折扣标签
        const discountBadge = document.querySelector('.discount-badge');
        if (discountBadge) {
            const discount = calculateDiscount(currentProduct.originalPrice, currentProduct.price);
            discountBadge.textContent = `-${discount}%`;
            discountBadge.style.display = 'inline';
        }
    }
    
    // 更新描述
    const descElement = document.getElementById('product-desc');
    if (descElement) {
        descElement.textContent = productDesc;
    }
    
    // 更新主图片为色块
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        mainImage.style.display = 'none';
        const imageContainer = mainImage.parentElement;
        imageContainer.style.background = `linear-gradient(135deg, ${currentProduct.color}, ${currentProduct.color}dd)`;
        imageContainer.style.display = 'flex';
        imageContainer.style.alignItems = 'center';
        imageContainer.style.justifyContent = 'center';
        imageContainer.style.color = 'white';
        imageContainer.style.fontSize = '2rem';
        imageContainer.style.fontWeight = 'bold';
        imageContainer.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">💻</div>
                <div>${productName.split(' - ')[0]}</div>
            </div>
        `;
    }
    
    // 更新缩略图为色块
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.style.background = `linear-gradient(135deg, ${currentProduct.color}, ${currentProduct.color}dd)`;
        thumbnail.style.display = 'flex';
        thumbnail.style.alignItems = 'center';
        thumbnail.style.justifyContent = 'center';
        thumbnail.style.color = 'white';
        thumbnail.style.fontSize = '1rem';
        thumbnail.style.fontWeight = 'bold';
        thumbnail.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 1.5rem;">💻</div>
            </div>
        `;
    });
    
    // 渲染外观选项
    renderAppearanceOptions();
    
    // 渲染尺码选项
    renderVersionOptions();
    
    // 更新页面标题
    document.title = `${productName} - ${getTranslation('logo')}`;
}

// 渲染外观选项
function renderAppearanceOptions() {
    const colorOptions = document.querySelector('.color-options');
    if (!colorOptions || !currentProduct) return;
    
    colorOptions.innerHTML = currentProduct.colors.map(color => `
        <div class="color-option ${color === selectedColor ? 'active' : ''}" 
             data-color="${color}" 
             style="background-color: ${getAppearanceValue(color)};"
             onclick="selectAppearance('${color}')">
        </div>
    `).join('');
}

// 渲染版本选项
function renderVersionOptions() {
    const sizeOptions = document.querySelector('.size-options');
    if (!sizeOptions || !currentProduct) return;
    
    sizeOptions.innerHTML = currentProduct.sizes.map(size => `
        <div class="size-option ${size === selectedSize ? 'active' : ''}" 
             data-size="${size}"
             onclick="selectSize('${size}')">
            ${size}
        </div>
    `).join('');
}

// 获取外观值
function getAppearanceValue(color) {
    const colorMap = {
        'black': '#000000',
        'white': '#ffffff',
        'red': '#ff0000',
        'blue': '#0066cc',
        'green': '#00cc66',
        'yellow': '#ffcc00',
        'pink': '#ff6699',
        'gray': '#666666'
    };
    
    return colorMap[color] || '#cccccc';
}

// 选择外观
function selectAppearance(color) {
    selectedColor = color;
    
    // 更新外观选项状态
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        if (option.getAttribute('data-color') === color) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
}

// 选择版本
function selectSize(size) {
    selectedSize = size;
    
    // 更新版本选项状态
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        if (option.getAttribute('data-size') === size) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
}

// 切换主图片
function switchMainImage(index) {
    currentImageIndex = index;
    
    // 更新缩略图状态
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumbnail, i) => {
        if (i === index) {
            thumbnail.classList.add('active');
        } else {
            thumbnail.classList.remove('active');
        }
    });
    
    // 实际项目中这里应该更新主图片
    // const mainImage = document.getElementById('main-product-image');
    // mainImage.src = productImages[index];
}

// 切换标签页
function switchTab(tabId) {
    // 更新标签头状态
    const tabHeaders = document.querySelectorAll('.tab-header');
    tabHeaders.forEach(header => {
        if (header.getAttribute('data-tab') === tabId) {
            header.classList.add('active');
        } else {
            header.classList.remove('active');
        }
    });
    
    // 更新标签内容状态
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        if (content.id === tabId) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });
}

// 添加到购物车
function addToCartFromProduct() {
    if (!currentProduct) return;
    
    // 添加到购物车
    addItemToCart(currentProduct.id, selectedQuantity, 'default', 'default');
    
    // 显示成功提示
    showNotification(getTranslation('added-to-cart'));
    
    // 跳转到购物车页面
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 500);
}

// 立即购买软件服务
function goToPayment() {
    if (!currentProduct) {
        console.error('No product selected');
        return;
    }
    
    console.log('Go to payment clicked for software service:', currentProduct.id);
    
    // 直接跳转到付款流程页面
    window.location.href = 'payment.html';
}

// 立即购买
function buyNow() {
    if (!currentProduct) {
        console.error('No product selected');
        return;
    }
    
    // 验证选择
    if (!selectedColor || !selectedSize) {
        showNotification(getTranslation('select-appearance-version'));
        return;
    }
    
    console.log('Buy now clicked for product:', currentProduct.id);
    
    // 添加到购物车
    addItemToCart(currentProduct.id, selectedQuantity, selectedColor, selectedSize);
    
    // 设置直接购买标记
    sessionStorage.setItem('directPurchase', 'true');
    
    // 直接跳转到支付页面
    window.location.href = 'payment.html';
}

// 添加商品到购物车的具体实现
function addItemToCart(productId, quantity, color, size) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 获取商品信息
    let product;
    if (typeof getProductById === 'function') {
        product = getProductById(productId);
    } else {
        // 如果getProductById函数不存在，手动查找
        const products = [
            {
                id: 1, name: { zh: '公司内容管理系统 - 企业版', en: 'Enterprise Content Management System' }, price: 499.99
            },
            {
                id: 2, name: { zh: '博客系统 - 专业版', en: 'Professional Blog System' }, price: 199.99
            },
            {
                id: 3, name: { zh: '商城后台系统 - 旗舰版', en: 'Flagship E-commerce Backend System' }, price: 899.99
            },
            {
                id: 4, name: { zh: '商城APP模板 - 高级版', en: 'Advanced E-commerce App Template' }, price: 299.99
            },
            {
                id: 5, name: { zh: '软件服务套件 - 完整版', en: 'Complete Software Service Suite' }, price: 1499.99
            },
            {
                id: 6, name: { zh: '企业解决方案 - 定制版', en: 'Custom Enterprise Solution' }, price: 2999.99
            }
        ];
        product = products.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // 检查是否已存在相同配置的商品
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && 
        item.color === color && 
        item.size === size
    );
    
    if (existingItemIndex > -1) {
        // 如果存在，增加数量
        cart[existingItemIndex].quantity += quantity;
    } else {
        // 如果不存在，添加新商品
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            color: color,
            size: size,
            addedAt: new Date().toISOString()
        });
    }
    
    // 保存到本地存储
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // 更新全局购物车变量（如果存在）
    if (typeof window.cart !== 'undefined') {
        window.cart = cart;
    }
    
    // 更新购物车计数
    updateCartCountInProduct();
    
    console.log('Item added to cart:', { productId, quantity, color, size });
    console.log('Current cart:', cart);
}

// 更新购物车计数（专门为product页面）
function updateCartCountInProduct() {
    // 重新从localStorage读取购物车数据
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = currentCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        console.log('Product page - Cart count updated:', totalItems);
        
        // 添加视觉反馈
        cartCount.style.transform = 'scale(1.2)';
        cartCount.style.color = '#e74c3c';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
            cartCount.style.color = '';
        }, 300);
    }
    
    // 如果main.js的updateCartCount函数存在，也调用它
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
}

// 加载相关商品
function loadRelatedProducts() {
    if (!currentProduct) return;
    
    const relatedGrid = document.getElementById('related-products-grid');
    if (!relatedGrid) return;
    
    // 获取同分类的其他商品
    let relatedProducts = [];
    if (typeof getProductsByCategory === 'function') {
        relatedProducts = getProductsByCategory(currentProduct.category)
            .filter(product => product.id !== currentProduct.id)
            .slice(0, 4);
    } else {
        // 如果getProductsByCategory函数不存在，手动过滤
        const products = [
            {
                id: 1, name: { zh: '公司内容管理系统 - 企业版', en: 'Enterprise Content Management System' }, category: 'cms', price: 499.99, color: '#667eea'
            },
            {
                id: 2, name: { zh: '博客系统 - 专业版', en: 'Professional Blog System' }, category: 'blog', price: 199.99, color: '#764ba2'
            },
            {
                id: 3, name: { zh: '商城后台系统 - 旗舰版', en: 'Flagship E-commerce Backend System' }, category: 'ecommerce', price: 899.99, color: '#3498db'
            },
            {
                id: 4, name: { zh: '商城APP模板 - 高级版', en: 'Advanced E-commerce App Template' }, category: 'mobile', price: 299.99, color: '#8e44ad'
            },
            {
                id: 5, name: { zh: '软件服务套件 - 完整版', en: 'Complete Software Service Suite' }, category: 'suite', price: 1499.99, color: '#27ae60'
            },
            {
                id: 6, name: { zh: '企业解决方案 - 定制版', en: 'Custom Enterprise Solution' }, category: 'enterprise', price: 2999.99, color: '#5571d6'
            }
        ];
        
        relatedProducts = products
            .filter(product => product.category === currentProduct.category && product.id !== currentProduct.id)
            .slice(0, 4);
    }
    
    relatedGrid.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');
}

// 更新面包屑
function updateBreadcrumb() {
    if (!currentProduct) return;
    
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
        const productName = currentProduct.name[currentLanguage] || currentProduct.name.zh;
        breadcrumb.textContent = productName;
    }
}

// 图片放大功能
function zoomImage() {
    // 实现图片放大功能
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        // 创建放大镜效果或模态框
        showImageModal(mainImage.src);
    }
}

// 显示图片模态框
function showImageModal(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="closeImageModal()">
            <div class="modal-image-container">
                <img src="${imageSrc}" alt="Product Image">
                <button class="close-modal" onclick="closeImageModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

// 关闭图片模态框
function closeImageModal() {
    const modal = document.querySelector('.image-modal');
    if (modal) {
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    }
}

// 添加到收藏夹
function addToWishlist() {
    if (!currentProduct) return;
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (!wishlist.includes(currentProduct.id)) {
        wishlist.push(currentProduct.id);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        
        // 更新收藏按钮状态
        const wishlistBtn = document.querySelector('.btn-wishlist');
        if (wishlistBtn) {
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
            wishlistBtn.style.background = '#3498db';
            wishlistBtn.style.color = 'white';
        }
        
        showNotification(getTranslation('added-to-wishlist'));
    }
}

// 检查是否已收藏
function checkWishlistStatus() {
    if (!currentProduct) return;
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistBtn = document.querySelector('.btn-wishlist');
    
    if (wishlist.includes(currentProduct.id) && wishlistBtn) {
        wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
        wishlistBtn.style.background = '#3498db';
        wishlistBtn.style.color = 'white';
    }
}