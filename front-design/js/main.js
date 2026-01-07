// 全局变量
let currentSlide = 0;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 软件服务和模板产品数据
const products = [
    {
        id: 1,
        name: { zh: '企业内容管理系统 - 基础版', en: 'Enterprise CMS - Basic Edition' },
        price: 499.99,
        originalPrice: 799.99,
        image: null,
        color: '#667eea',
        category: 'cms',
        rating: 4.8,
        reviews: 2156,
        serviceType: 'software',
        duration: getTranslation('duration-lifetime'),
        benefits: [getTranslation('benefit-multi-site'), getTranslation('benefit-workflow'), getTranslation('benefit-permission'), getTranslation('benefit-support')],
        description: { 
            zh: '专业的企业级内容管理平台，支持多站点管理、工作流审批、权限控制等功能。',
            en: 'Professional enterprise-level content management platform with multi-site management, workflow approval, permission control and other features.'
        }
    },
    {
        id: 2,
        name: { zh: '智能博客系统 - 专业版', en: 'Smart Blog System - Pro Edition' },
        price: 299.99,
        originalPrice: 399.99,
        image: null,
        color: '#764ba2',
        category: 'blog',
        rating: 4.9,
        reviews: 3421,
        serviceType: 'software',
        features: [getTranslation('feature-ai-writing'), getTranslation('feature-seo'), getTranslation('feature-multi-language'), getTranslation('feature-social')],
        description: { 
            zh: '现代化的博客平台，支持AI写作助手、SEO优化、多语言、社交媒体集成等功能。',
            en: 'Modern blog platform with AI writing assistant, SEO optimization, multi-language support, social media integration and other features.'
        }
    },
    {
        id: 3,
        name: { zh: '电商商城系统 - 企业版', en: 'Ecommerce Shop System - Enterprise Edition' },
        price: 1499.99,
        originalPrice: 1999.99,
        image: null,
        color: '#e74c3c',
        category: 'ecommerce',
        rating: 4.7,
        reviews: 1876,
        serviceType: 'software',
        duration: getTranslation('duration-1-year'),
        rewards: [getTranslation('reward-multi-store'), getTranslation('reward-payment'), getTranslation('reward-inventory'), getTranslation('reward-marketing')],
        description: { 
            zh: '完整的电商解决方案，支持多店铺、多支付方式、库存管理、营销活动等功能。',
            en: 'Complete e-commerce solution with multi-store support, multiple payment methods, inventory management, marketing activities and other features.'
        }
    },
    {
        id: 4,
        name: { zh: '移动应用开发 - 定制服务', en: 'Mobile App Development - Custom Service' },
        price: 6999.99,
        originalPrice: 8999.99,
        image: null,
        color: '#8e44ad',
        category: 'mobile',
        rating: 4.6,
        reviews: 2890,
        serviceType: 'development',
        platforms: [getTranslation('platform-ios'), getTranslation('platform-android'), getTranslation('platform-miniprogram')],
        description: { 
            zh: '专业的移动应用开发服务，支持iOS、Android、小程序等多平台开发。',
            en: 'Professional mobile app development service supporting iOS, Android, mini-program and other platforms.'
        }
    },
    {
        id: 5,
        name: { zh: '云服务平台 - 基础套餐', en: 'Cloud Platform - Basic Package' },
        price: 199.99,
        originalPrice: 249.99,
        image: null,
        color: '#27ae60',
        category: 'cloud',
        rating: 4.8,
        reviews: 1654,
        serviceType: 'cloud',
        contents: [getTranslation('content-compute'), getTranslation('content-storage'), getTranslation('content-database'), getTranslation('content-security')],
        description: { 
            zh: '企业级云服务平台，提供弹性计算、存储、数据库、安全等一站式云服务。',
            en: 'Enterprise-level cloud platform providing elastic computing, storage, database, security and other one-stop cloud services.'
        }
    },
    {
        id: 6,
        name: { zh: 'AI智能解决方案 - 入门版', en: 'AI Solutions - Starter Edition' },
        price: 999.99,
        originalPrice: 1299.99,
        image: null,
        color: '#5571d6',
        category: 'ai',
        rating: 4.9,
        reviews: 4521,
        serviceType: 'ai',
        features: [getTranslation('feature-chatbot'), getTranslation('feature-analytics'), getTranslation('feature-automation'), getTranslation('feature-customization')],
        description: { 
            zh: '基于人工智能的智能解决方案，包括智能客服、数据分析、自动化流程等。',
            en: 'AI-based intelligent solutions including smart customer service, data analysis, automation processes and more.'
        }
    }
];

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    setupEventListeners();
    updateCartCount();
    loadFeaturedProducts();
    initializeSlider();
    updateLanguage();
}

// 设置事件监听器
function setupEventListeners() {
    // 移动端菜单切换
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // 轮播图控制
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // 自动轮播
    setInterval(nextSlide, 5000);
    
    // 为动态生成的商品卡片按钮添加事件委托
    document.addEventListener('click', function(e) {
        const target = e.target;
        const addToCartBtn = target.closest('.add-to-cart');
        const purchaseBtn = target.closest('.purchase-now');
        const productCard = target.closest('.product-card');
        
        // 处理加入购物车按钮
        if (addToCartBtn) {
            e.preventDefault();
            e.stopPropagation();
            if (productCard) {
                const productId = parseInt(productCard.dataset.productId);
                if (productId && typeof addToCartFromList === 'function') {
                    addToCartFromList(productId);
                }
            }
        }
        
        // 处理立即购买按钮
        if (purchaseBtn) {
            e.preventDefault();
            e.stopPropagation();
            if (productCard) {
                const productId = parseInt(productCard.dataset.productId);
                if (productId && typeof goToPayment === 'function') {
                    goToPayment(productId);
                }
            }
        }
        
        // 处理商品卡片点击（非按钮区域）
        if (productCard && !addToCartBtn && !purchaseBtn && !target.closest('.product-actions')) {
            const productId = parseInt(productCard.dataset.productId);
            if (productId && typeof goToProduct === 'function') {
                goToProduct(productId);
            }
        }
    });
}

// 轮播图功能
function initializeSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    showSlide(0);
    
    // 添加鼠标滑动支持
    addSwipeSupport();
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // 隐藏所有幻灯片
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // 显示当前幻灯片
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (dots[index]) {
        dots[index].classList.add('active');
    }
    
    currentSlide = index;
}

function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function currentSlideIndex(index) {
    showSlide(index - 1);
}

// 加载特色商品
function loadFeaturedProducts() {
    const grid = document.getElementById('featured-products-grid');
    if (!grid) return;
    
    const featuredProducts = products.slice(0, 6);
    grid.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// 创建商品卡片
function createProductCard(product) {
    const discount = Math.round((1 - product.price / product.originalPrice) * 100);
    const name = product.name[currentLanguage] || product.name.zh;
    const description = product.description[currentLanguage] || product.description.zh;
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image" style="background: linear-gradient(135deg, ${product.color}, ${product.color}dd); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem; font-weight: bold; text-align: center; padding: 2rem;">
                <div>
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">💻</div>
                    <div>${name.split(' - ')[0]}</div>
                </div>
                ${discount > 0 ? `<div class="product-badge">-${discount}%</div>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${name}</h3>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">(${product.rating}) ${product.reviews} ${getTranslation('reviews')}</span>
                </div>
                <div class="product-actions">
                     <button class="add-to-cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="buy-now">
                        <i class="fas fa-bolt"></i>
                        <span>${getTranslation('buy-now')}</span>
                    </button>
                    <button class="btn-wishlist" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// 生成星级评分
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// 轮播图加入购物车功能
function addToCartFromSlider(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // 默认参数
    const quantity = 1;
    const selectedTheme = getTranslation('theme-standard');
    const selectedVersion = getTranslation('version-basic');
    
    addToCart(productId, quantity);
    showNotification(getTranslation('item-added-to-cart'));
}

// 从列表页面添加到购物车（兼容产品卡片点击）
function addToCartFromList(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // 默认参数
    const quantity = 1;
    const selectedTheme = getTranslation('theme-standard');
    const selectedVersion = getTranslation('version-basic');
    
    addToCart(productId, quantity);
    showNotification(getTranslation('item-added-to-cart'));
}

// 添加到购物车
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const cartItem = {
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
    };
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push(cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(getTranslation('service-item-added-to-cart'));
}

// 添加商品到购物车的具体实现（与product.js兼容）
function addItemToCart(productId, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 获取商品信息
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // 检查是否已存在相同商品
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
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
            addedAt: new Date().toISOString()
        });
    }
    
    // 保存到本地存储
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // 更新全局购物车变量
    window.cart = cart;
    
    // 更新购物车计数
    updateCartCount();
    
    console.log('Item added to cart:', { productId, quantity });
}

// 更新购物车数量
function updateCartCount() {
    // 重新从localStorage读取购物车数据
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    window.cart = currentCart; // 更新全局变量
    
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = currentCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        console.log('Cart count updated:', totalItems);
    }
}

// 跳转到商品详情页
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// 跳转到支付页面
function goToPayment(productId) {
    // 直接跳转到支付页面，传递商品ID
    window.location.href = `payment.html?productId=${productId}`;
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 3秒后移除通知
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// 获取商品数据
function getProducts() {
    return products;
}

// 根据ID获取商品
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// 根据分类获取商品
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}

// 搜索商品
function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter(product => 
        product.name.zh.toLowerCase().includes(lowerQuery) ||
        product.name.en.toLowerCase().includes(lowerQuery) ||
        product.description.zh.toLowerCase().includes(lowerQuery) ||
        product.description.en.toLowerCase().includes(lowerQuery)
    );
}

// 格式化价格
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// 计算折扣百分比
function calculateDiscount(originalPrice, currentPrice) {
    return Math.round((1 - currentPrice / originalPrice) * 100);
}

// 获取购物车
function getCart() {
    return cart;
}

// 清空购物车
function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
    updateCartCount();
}

// 添加鼠标滑动支持
function addSwipeSupport() {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    
    let startX = 0;
    let currentX = 0;
    let isSwiping = false;
    
    slider.addEventListener('mousedown', (e) => {
        isSwiping = true;
        startX = e.clientX;
        currentX = startX;
        e.preventDefault();
    });
    
    slider.addEventListener('mousemove', (e) => {
        if (!isSwiping) return;
        currentX = e.clientX;
    });
    
    slider.addEventListener('mouseup', (e) => {
        if (!isSwiping) return;
        
        const deltaX = currentX - startX;
        const threshold = 50; // 滑动阈值
        
        if (deltaX > threshold) {
            // 向右滑动，显示上一张
            prevSlide();
        } else if (deltaX < -threshold) {
            // 向左滑动，显示下一张
            nextSlide();
        }
        
        isSwiping = false;
    });
    
    slider.addEventListener('mouseleave', () => {
        isSwiping = false;
    });
    
    // 触摸设备支持
    slider.addEventListener('touchstart', (e) => {
        isSwiping = true;
        startX = e.touches[0].clientX;
        currentX = startX;
    });
    
    slider.addEventListener('touchmove', (e) => {
        if (!isSwiping) return;
        currentX = e.touches[0].clientX;
    });
    
    slider.addEventListener('touchend', (e) => {
        if (!isSwiping) return;
        
        const deltaX = currentX - startX;
        const threshold = 30; // 触摸设备阈值稍小
        
        if (deltaX > threshold) {
            prevSlide();
        } else if (deltaX < -threshold) {
            nextSlide();
        }
        
        isSwiping = false;
    });
}

// 从购物车移除商品
function removeFromCart(productId) {
    // 重新从localStorage读取购物车数据
    let currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 过滤掉要删除的商品
    currentCart = currentCart.filter(item => !(item.id === productId));
    
    // 更新localStorage和全局变量
    localStorage.setItem('cart', JSON.stringify(currentCart));
    cart = currentCart;
    updateCartCount();
    
    console.log('Item removed from cart:', productId);
}

// 更新购物车商品数量
function updateCartItemQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
        }
    }
}

// 计算购物车总价
function calculateCartTotal(cartData = null) {
    const currentCart = cartData || JSON.parse(localStorage.getItem('cart')) || [];
    return currentCart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// 计算运费
function calculateShipping(total) {
    return total >= 99 ? 0 : 15;
}

// 计算服务费
function calculateServiceFee(total) {
    return total >= 50 ? 0 : 5;
}

// 应用优惠券
function applyCoupon(code) {
    const coupons = {
        'WELCOME10': 0.1,
        'SAVE20': 0.2,
        'NEWUSER': 0.15
    };
    
    return coupons[code] || 0;
}