// 支付页面功能
let currentOrder = null;
let paymentTimer = null;
let timeRemaining = 15 * 60; // 15分钟

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializePaymentPage();
});

// 初始化支付页面
function initializePaymentPage() {
    loadOrderData();
    setupPaymentEventListeners();
    loadPaymentItems();
    updatePaymentSummary();
    startPaymentTimer();
}

// 加载订单数据
function loadOrderData() {
    const savedOrder = sessionStorage.getItem('currentOrder');
    
    if (savedOrder) {
        currentOrder = JSON.parse(savedOrder);
    } else {
        // 检查URL参数中是否有商品ID（从立即购买按钮跳转）
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('productId');
        
        if (productId) {
            // 根据商品ID创建直接购买订单
            createDirectPurchaseOrderFromProductId(productId);
        } else {
            // 检查是否是直接购买模式（从立即购买按钮跳转）
            const directPurchase = sessionStorage.getItem('directPurchase');
            if (directPurchase === 'true') {
                // 创建直接购买订单
                createDirectPurchaseOrder();
            } else {
                // 如果没有订单数据且不是直接购买，重定向到购物车
                window.location.href = 'cart.html';
                return;
            }
        }
    }
}

// 设置事件监听器
function setupPaymentEventListeners() {
    // 支付方式选择
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            switchPaymentMethod(this.value);
        });
    });
    
    // 信用卡输入格式化
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', formatCardNumber);
    }
    
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', formatExpiry);
    }
    
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', formatCVV);
    }
}

// 切换支付方式
function switchPaymentMethod(method) {
    // 隐藏所有支付内容
    const methodContents = document.querySelectorAll('.method-content');
    methodContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // 显示选中的支付方式
    const selectedContent = document.querySelector(`#${method}-method .method-content`);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
    
    // 更新支付金额显示
    updatePaymentAmounts(currentOrder.pricing.total);
}

// 更新支付金额显示
function updatePaymentAmounts(amount) {
    const amountElements = document.querySelectorAll('.amount');
    amountElements.forEach(element => {
        element.textContent = `$${amount.toFixed(2)}`;
    });
}

// 格式化信用卡号
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    
    if (formattedValue.length > 19) {
        formattedValue = formattedValue.substr(0, 19);
    }
    
    e.target.value = formattedValue;
}

// 格式化有效期
function formatExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    e.target.value = value;
}

// 格式化CVV
function formatCVV(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 4) {
        value = value.substring(0, 4);
    }
    
    e.target.value = value;
}

// 加载支付商品
function loadPaymentItems() {
    const paymentItems = document.getElementById('payment-items');
    if (!paymentItems) return;
    
    // 获取选中的购物车商品
    const selectedItems = getSelectedCartItems();
    
    if (selectedItems.length === 0) {
        // 如果没有选中商品，显示默认商品（直接购买模式）
        if (currentOrder && currentOrder.items) {
            paymentItems.innerHTML = currentOrder.items.map(item => createPaymentItemHTML(item)).join('');
        }
        return;
    }
    
    // 显示选中的商品
    paymentItems.innerHTML = selectedItems.map(item => createPaymentItemHTML(item)).join('');
    
    // 更新商品数量显示
    const orderItemsCount = document.getElementById('order-items-count');
    if (orderItemsCount) {
        orderItemsCount.textContent = `${selectedItems.length}件商品`;
    }
}

// 创建支付商品HTML
function createPaymentItemHTML(item) {
    const product = getProductById(item.id);
    if (!product) return '';
    
    const productName = product.name[currentLanguage] || product.name.zh;
    
    return `
        <div class="order-item">
            <div class="item-icon">
                <span>💻</span>
            </div>
            <div class="item-info">
                <h4>${productName}</h4>
                <p>数量: ${item.quantity}</p>
            </div>
            <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `;
}

// 更新支付摘要
function updatePaymentSummary() {
    // 获取选中的购物车商品
    const selectedItems = getSelectedCartItems();
    
    if (selectedItems.length === 0 && currentOrder) {
        // 直接购买模式，使用当前订单数据
        const { subtotal, deliveryFee, tax, discount, total } = currentOrder.pricing;
        
        // 更新价格明细
        const subtotalElement = document.getElementById('payment-subtotal');
        const feeElement = document.getElementById('payment-shipping');
        const taxElement = document.getElementById('payment-tax');
        const discountElement = document.getElementById('payment-discount');
        const totalElement = document.getElementById('payment-total');
        
        if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        if (feeElement) feeElement.textContent = deliveryFee === 0 ? getTranslation('free') : `$${deliveryFee.toFixed(2)}`;
        if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
        if (discountElement) discountElement.textContent = `-$${discount.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
        
        // 更新所有金额显示
        updatePaymentAmounts(total);
        return;
    }
    
    // 购物车模式，计算选中商品的价格
    const subtotal = calculateSubtotal(selectedItems);
    const deliveryFee = 0; // 无运费
    const tax = subtotal * 0.1; // 10%税费
    const discount = 0; // 无优惠
    const total = subtotal + deliveryFee + tax - discount;
    
    // 更新价格明细
    const subtotalElement = document.getElementById('payment-subtotal');
    const feeElement = document.getElementById('payment-shipping');
    const taxElement = document.getElementById('payment-tax');
    const discountElement = document.getElementById('payment-discount');
    const totalElement = document.getElementById('payment-total');
    
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (feeElement) feeElement.textContent = deliveryFee === 0 ? getTranslation('free') : `$${deliveryFee.toFixed(2)}`;
    if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
    if (discountElement) discountElement.textContent = `-$${discount.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    
    // 更新所有金额显示
    updatePaymentAmounts(total);
}

// 开始支付倒计时
function startPaymentTimer() {
    const countdownElement = document.getElementById('countdown');
    
    paymentTimer = setInterval(() => {
        timeRemaining--;
        
        if (timeRemaining <= 0) {
            clearInterval(paymentTimer);
            handlePaymentTimeout();
            return;
        }
        
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        
        if (countdownElement) {
            countdownElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            // 最后1分钟变红色
            if (timeRemaining <= 60) {
                countdownElement.style.color = '#dc3545';
            }
        }
    }, 1000);
}

// 处理支付超时
function handlePaymentTimeout() {
    showPaymentModal('timeout', 
        getTranslation('payment-timeout'),
        getTranslation('payment-timeout-desc')
    );
    
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 3000);
}

// 确认支付
function confirmPayment() {
    const selectedMethod = document.querySelector('input[name="payment-method"]:checked');
    
    if (!selectedMethod) {
        showNotification(getTranslation('select-payment-method'));
        return;
    }
    
    const paymentMethod = selectedMethod.value;
    
    // 验证支付信息
    if (!validatePaymentMethod(paymentMethod)) {
        return;
    }
    
    // 显示支付处理模态框
    showPaymentModal('processing',
        getTranslation('payment-processing'),
        getTranslation('payment-processing-desc')
    );
    
    // 模拟支付处理
    setTimeout(() => {
        processPayment(paymentMethod);
    }, 2000);
}

// 验证支付方式
function validatePaymentMethod(method) {
    if (method === 'card') {
        const cardNumber = document.getElementById('card-number').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        const cardholder = document.getElementById('cardholder').value;
        
        if (!cardNumber || !expiry || !cvv || !cardholder) {
            showNotification(getTranslation('complete-card-info'));
            return false;
        }
        
        // 简单验证
        if (cardNumber.replace(/\s/g, '').length !== 16) {
            showNotification(getTranslation('valid-card-number'));
            return false;
        }
        
        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            showNotification(getTranslation('valid-expiry-date'));
            return false;
        }
        
        if (cvv.length < 3) {
            showNotification(getTranslation('valid-cvv'));
            return false;
        }
    }
    
    return true;
}

// 处理支付
function processPayment(method) {
    // 模拟支付成功/失败
    const success = Math.random() > 0.1; // 90%成功率
    
    if (success) {
        // 支付成功
        currentOrder.status = 'paid';
        currentOrder.paymentTime = new Date().toISOString();
        
        // 保存订单
        saveOrder(currentOrder);
        
        // 清空购物车
        clearCart();
        
        // 清除session数据
        sessionStorage.removeItem('checkoutCart');
        sessionStorage.removeItem('appliedCoupon');
        sessionStorage.removeItem('couponDiscount');
        
        showPaymentModal('success',
            getTranslation('payment-success'),
            getTranslation('payment-success-desc')
        );
        
        // 停止倒计时
        if (paymentTimer) {
            clearInterval(paymentTimer);
        }
        
        // 显示查看订单按钮
        setTimeout(() => {
            const statusActions = document.getElementById('status-actions');
            if (statusActions) {
                statusActions.style.display = 'block';
            }
        }, 1000);
        
    } else {
        // 支付失败
        showPaymentModal('error',
            getTranslation('payment-failed'),
            getTranslation('payment-failed-desc')
        );
    }
}

// 显示支付状态模态框
function showPaymentModal(status, title, message) {
    const modal = document.getElementById('payment-modal');
    const statusIcon = document.getElementById('status-icon');
    const statusTitle = document.getElementById('status-title');
    const statusMessage = document.getElementById('status-message');
    
    if (!modal) return;
    
    // 更新图标
    let iconHTML = '';
    let iconClass = '';
    
    switch (status) {
        case 'processing':
            iconHTML = '<i class="fas fa-spinner fa-spin"></i>';
            iconClass = 'processing';
            break;
        case 'success':
            iconHTML = '<i class="fas fa-check-circle"></i>';
            iconClass = 'success';
            break;
        case 'error':
        case 'timeout':
            iconHTML = '<i class="fas fa-times-circle"></i>';
            iconClass = 'error';
            break;
    }
    
    if (statusIcon) {
        statusIcon.innerHTML = iconHTML;
        statusIcon.className = `status-icon ${iconClass}`;
    }
    
    if (statusTitle) statusTitle.textContent = title;
    if (statusMessage) statusMessage.textContent = message;
    
    modal.style.display = 'block';
}

// 关闭支付模态框
function closePaymentModal() {
    const modal = document.getElementById('payment-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// 保存订单
function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.unshift(order);
    
    // 最多保存50个订单
    if (orders.length > 50) {
        orders = orders.slice(0, 50);
    }
    
    localStorage.setItem('orders', JSON.stringify(orders));
}

// 返回结账页面
function goBackToCheckout() {
    window.location.href = 'checkout.html';
}

// 跳转到订单确认页面
function goToOrderConfirmation() {
    if (currentOrder) {
        sessionStorage.setItem('confirmedOrder', JSON.stringify(currentOrder));
        window.location.href = 'order-confirmation.html';
    }
}

// 重新支付
function retryPayment() {
    closePaymentModal();
    
    // 重置倒计时
    timeRemaining = 15 * 60;
    startPaymentTimer();
}

// 创建直接购买订单
function createDirectPurchaseOrder() {
    // 获取购物车中的最新商品（立即购买添加的商品）
    const cart = getCart();
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    // 使用购物车中的最新商品创建订单
    const latestItem = cart[cart.length - 1];
    const product = getProductById(latestItem.id);
    
    if (!product) {
        window.location.href = 'cart.html';
        return;
    }
    
    const productName = product.name[currentLanguage] || product.name.zh;
    const subtotal = latestItem.price * latestItem.quantity;
    const total = subtotal; // 直接购买没有额外费用
    
    currentOrder = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        items: [latestItem],
        customer: {
            firstName: '',
            lastName: '',
            email: '',
            phone: ''
        },
        shipping: {
            address: '',
            city: '',
            province: '',
            postalCode: '',
            method: 'standard'
        },
        payment: {
            method: 'alipay',
            cardLast4: null
        },
        pricing: {
            subtotal: subtotal,
            deliveryFee: 0,
            tax: 0,
            discount: 0,
            total: total
        },
        notes: '',
        status: 'pending',
        isDirectPurchase: true
    };
    
    // 保存订单到sessionStorage
    sessionStorage.setItem('currentOrder', JSON.stringify(currentOrder));
    
    // 清除直接购买标记
    sessionStorage.removeItem('directPurchase');
}

// 根据商品ID创建直接购买订单
function createDirectPurchaseOrderFromProductId(productId) {
    const product = getProductById(productId);
    
    if (!product) {
        window.location.href = 'cart.html';
        return;
    }
    
    const productName = product.name[currentLanguage] || product.name.zh;
    const subtotal = product.price;
    const total = subtotal; // 直接购买没有额外费用
    
    // 创建订单商品项
    const orderItem = {
        id: parseInt(productId),
        name: productName,
        price: product.price,
        quantity: 1,
        image: '',
        color: '',
        size: ''
    };
    
    currentOrder = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        items: [orderItem],
        customer: {
            firstName: '',
            lastName: '',
            email: '',
            phone: ''
        },
        shipping: {
            address: '',
            city: '',
            province: '',
            postalCode: '',
            method: 'standard'
        },
        payment: {
            method: 'alipay',
            cardLast4: null
        },
        pricing: {
            subtotal: subtotal,
            deliveryFee: 0,
            tax: 0,
            discount: 0,
            total: total
        },
        notes: '',
        status: 'pending',
        isDirectPurchase: true
    };
    
    // 保存订单到sessionStorage
    sessionStorage.setItem('currentOrder', JSON.stringify(currentOrder));
}

// 生成订单号
function generateOrderId() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    
    return `XC${year}${month}${day}${random}`;
}

// 获取主题名称（复用cart.js中的函数）
function getThemeName(theme) {
    const colorKeys = {
        'black': 'color-black',
        'white': 'color-white', 
        'red': 'color-red',
        'blue': 'color-blue',
        'green': 'color-green',
        'yellow': 'color-yellow',
        'pink': 'color-pink',
        'gray': 'color-gray'
    };
    
    const key = colorKeys[color];
    return key ? getTranslation(key) : color;
}

// 获取选中的购物车商品
function getSelectedCartItems() {
    const cart = getCart();
    const selectedItems = cart.filter(item => {
        const checkbox = document.querySelector(`.cart-item-checkbox[data-id="${item.id}"]`);
        return checkbox ? checkbox.checked : true;
    });
    return selectedItems;
}

// 计算商品小计
function calculateSubtotal(items) {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// 获取购物车数据
function getCart() {
    const cartData = localStorage.getItem('cart');
    return cartData ? JSON.parse(cartData) : [];
}

// 获取商品信息
function getProductById(productId) {
    // 尝试从全局作用域获取商品数据
    if (typeof window.getProductById === 'function') {
        return window.getProductById(productId);
    }
    
    // 如果全局函数不存在，使用模拟数据作为后备
    const products = {
        1: { name: { zh: '公司内容系统 - 基础版', en: 'Company CMS - Basic' }, price: 499 },
        2: { name: { zh: '公司内容系统 - 专业版', en: 'Company CMS - Pro' }, price: 1299 },
        3: { name: { zh: '公司内容系统 - 企业版', en: 'Company CMS - Enterprise' }, price: 3999 },
        4: { name: { zh: '博客系统 - 标准版', en: 'Blog System - Standard' }, price: 299 },
        5: { name: { zh: '商城后台系统 - 完整版', en: 'E-commerce Backend - Complete' }, price: 1999 }
    };
    return products[productId] || { name: { zh: '未知商品', en: 'Unknown Product' }, price: 0 };
}

// 页面卸载时清理定时器
window.addEventListener('beforeunload', function() {
    if (paymentTimer) {
        clearInterval(paymentTimer);
    }
});