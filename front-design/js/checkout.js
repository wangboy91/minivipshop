// 结账页面功能
let checkoutData = {
    cart: [],
    appliedCoupon: null,
    couponDiscount: 0,
    deliveryMethod: 'standard',
    paymentMethod: 'alipay'
};

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeCheckoutPage();
});

// 初始化结账页面
function initializeCheckoutPage() {
    // 检查登录状态
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert('請先登入');
        window.location.href = 'user-register.html';
        return;
    }

    // 自动填充用户信息
    if (document.getElementById('firstName')) document.getElementById('firstName').value = currentUser.username;
    if (document.getElementById('email')) document.getElementById('email').value = currentUser.email;

    loadCheckoutData();
    setupCheckoutEventListeners();
    loadCheckoutItems();
    updateCheckoutSummary();
}

// 加载结账数据
function loadCheckoutData() {
    // 从sessionStorage获取购物车数据
    const savedCart = sessionStorage.getItem('checkoutCart');
    const savedCoupon = sessionStorage.getItem('appliedCoupon');
    const savedDiscount = sessionStorage.getItem('couponDiscount');
    
    if (savedCart) {
        checkoutData.cart = JSON.parse(savedCart);
    } else {
        // 如果没有结账数据，尝试从购物车获取选中的商品
        const cart = getCart();
        const selectedItems = cart.filter(item => {
            const checkbox = document.querySelector(`.cart-item-checkbox[data-id="${item.id}"]`);
            return checkbox ? checkbox.checked : true; // 默认选中
        });
        
        if (selectedItems.length > 0) {
            checkoutData.cart = selectedItems;
            sessionStorage.setItem('checkoutCart', JSON.stringify(selectedItems));
        } else {
            // 如果没有选中的商品，重定向到购物车
            window.location.href = 'cart.html';
            return;
        }
    }
    
    if (savedCoupon) {
        checkoutData.appliedCoupon = savedCoupon;
        checkoutData.couponDiscount = parseFloat(savedDiscount) || 0;
    }
}

// 设置事件监听器
function setupCheckoutEventListeners() {
    // 到账方式选择
    const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
    deliveryOptions.forEach(option => {
        option.addEventListener('change', function() {
            checkoutData.deliveryMethod = this.value;
            updateCheckoutSummary();
        });
    });
    
    // 支付方式选择
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            checkoutData.paymentMethod = this.value;
            toggleCardDetails(this.value === 'card');
        });
    });
    
    // 表单验证
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            validateAndSubmitOrder();
        });
    }
    
    // 省份选择联动
    const provinceSelect = document.getElementById('province');
    if (provinceSelect) {
        provinceSelect.addEventListener('change', function() {
            // 这里可以添加城市联动逻辑
            updateShippingCost();
        });
    }
}

// 切换信用卡详情显示
function toggleCardDetails(show) {
    const cardDetails = document.getElementById('card-details');
    if (cardDetails) {
        cardDetails.style.display = show ? 'block' : 'none';
    }
}

// 加载结账商品
function loadCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    if (!checkoutItems) return;
    
    checkoutItems.innerHTML = checkoutData.cart.map(item => createCheckoutItemHTML(item)).join('');
}

// 创建结账商品HTML
function createCheckoutItemHTML(item) {
    const product = getProductById(item.id);
    if (!product) return '';
    
    const productName = product.name[currentLanguage] || product.name.zh;
    const colorName = getColorName(item.color);
    
    return `
        <div class="order-item">
            <div style="width: 60px; height: 60px; background: linear-gradient(135deg, ${product.color || '#667eea'}, ${product.color || '#667eea'}dd); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; border-radius: 8px;">
                💻
            </div>
            <div class="item-info">
                <h4>${productName}</h4>
                <p>${colorName} / ${item.size} × ${item.quantity}</p>
            </div>
            <div class="item-total">¥${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `;
}

// 更新结账摘要
function updateCheckoutSummary() {
    const subtotal = checkoutData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = calculateDeliveryFee();
    const tax = calculateTax(subtotal);
    const discount = subtotal * checkoutData.couponDiscount;
    const total = subtotal + deliveryFee + tax - discount;
    
    // 更新显示
    const subtotalElement = document.getElementById('checkout-subtotal');
    const shippingElement = document.getElementById('checkout-shipping');
    const taxElement = document.getElementById('checkout-tax');
    const discountElement = document.getElementById('checkout-discount');
    const totalElement = document.getElementById('checkout-total');
    
    if (subtotalElement) subtotalElement.textContent = `¥${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = deliveryFee === 0 ? getTranslation('free') : `¥${deliveryFee.toFixed(2)}`;
    if (taxElement) taxElement.textContent = `¥${tax.toFixed(2)}`;
    if (discountElement) discountElement.textContent = `-¥${discount.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `¥${total.toFixed(2)}`;
}

// 计算服务费用
function calculateDeliveryFee() {
    const subtotal = checkoutData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    switch (checkoutData.deliveryMethod) {
        case 'standard':
            return subtotal >= 999 ? 0 : 50;
        case 'express':
            return 100;
        case 'overnight':
            return 200;
        default:
            return 0;
    }
}

// 计算税费
function calculateTax(subtotal) {
    // 简单的税费计算，实际项目中应该根据地区和商品类型计算
    return subtotal * 0.02; // 2%税率
}

// 更新服务费用
function updateServiceFee() {
    updateCheckoutSummary();
}

// 验证并提交订单
function validateAndSubmitOrder() {
    const formData = collectFormData();
    
    if (!validateFormData(formData)) {
        return;
    }
    
    // 创建订单
    const order = createOrder(formData);
    
    // 关联当前用户
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        order.userId = currentUser.id;
        
        // 保存到历史订单
        let allOrders = JSON.parse(localStorage.getItem('orders')) || [];
        allOrders.push(order);
        localStorage.setItem('orders', JSON.stringify(allOrders));
    }
    
    // 保存订单到sessionStorage
    sessionStorage.setItem('currentOrder', JSON.stringify(order));
    
    // 跳转到支付页面
    window.location.href = 'payment.html';
}

// 收集表单数据
function collectFormData() {
    return {
        firstName: document.getElementById('firstName')?.value || '',
        lastName: document.getElementById('lastName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        address: document.getElementById('address')?.value || '',
        city: document.getElementById('city')?.value || '',
        province: document.getElementById('province')?.value || '',
        postalCode: document.getElementById('postalCode')?.value || '',
        deliveryMethod: checkoutData.deliveryMethod,
        paymentMethod: checkoutData.paymentMethod,
        orderNotes: document.getElementById('orderNotes')?.value || '',
        cardNumber: document.getElementById('cardNumber')?.value || '',
        expiryDate: document.getElementById('expiryDate')?.value || '',
        cvv: document.getElementById('cvv')?.value || '',
        cardName: document.getElementById('cardName')?.value || ''
    };
}

// 验证表单数据
function validateFormData(data) {
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'province', 'postalCode'];
    
    for (const field of requiredFields) {
        if (!data[field]) {
            const fieldName = getFieldName(field);
            showNotification(formatText('fill-required-field', fieldName));
            document.getElementById(field)?.focus();
            return false;
        }
    }
    
    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification(getTranslation('valid-email'));
        document.getElementById('email')?.focus();
        return false;
    }
    
    // 手机号格式验证
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(data.phone)) {
        showNotification(getTranslation('valid-phone'));
        document.getElementById('phone')?.focus();
        return false;
    }
    
    // 信用卡信息验证
    if (data.paymentMethod === 'card') {
        if (!data.cardNumber || !data.expiryDate || !data.cvv || !data.cardName) {
            showNotification(getTranslation('complete-card-info'));
            return false;
        }
        
        // 简单的信用卡号验证
        const cardRegex = /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/;
        if (!cardRegex.test(data.cardNumber.replace(/\s/g, ''))) {
            showNotification(getTranslation('valid-card-number'));
            document.getElementById('cardNumber')?.focus();
            return false;
        }
    }
    
    return true;
}

// 获取字段名称
function getFieldName(field) {
    const fieldNames = {
        zh: {
            firstName: '姓名',
            lastName: '姓氏',
            email: '邮箱',
            phone: '手机号码',
            address: '详细地址',
            city: '城市',
            province: '省份',
            postalCode: '邮政编码'
        },
        en: {
            firstName: 'First Name',
            lastName: 'Last Name',
            email: 'Email',
            phone: 'Phone',
            address: 'Address',
            city: 'City',
            province: 'Province',
            postalCode: 'Postal Code'
        }
    };
    
    return fieldNames[currentLanguage][field] || field;
}

// 创建订单
function createOrder(formData) {
    const subtotal = checkoutData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = calculateDeliveryFee();
    const tax = calculateTax(subtotal);
    const discount = subtotal * checkoutData.couponDiscount;
    const total = subtotal + deliveryFee + tax - discount;
    
    return {
        id: generateOrderId(),
        date: new Date().toISOString(),
        items: checkoutData.cart,
        customer: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone
        },
        shipping: {
            address: formData.address,
            city: formData.city,
            province: formData.province,
            postalCode: formData.postalCode,
            method: formData.deliveryMethod
        },
        payment: {
            method: formData.paymentMethod,
            cardLast4: formData.cardNumber ? formData.cardNumber.slice(-4) : null
        },
        pricing: {
            subtotal: subtotal,
            deliveryFee: deliveryFee,
            tax: tax,
            discount: discount,
            total: total
        },
        notes: formData.orderNotes,
        status: 'pending',
        appliedCoupon: checkoutData.appliedCoupon
    };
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

// 返回购物车
function goBack() {
    window.location.href = 'cart.html';
}

// 提交订单
function proceedToPayment() {
    validateAndSubmitOrder();
}

// 自动填充测试数据
function fillTestData() {
    if (confirm(getTranslation('fill-test-data'))) {
        document.getElementById('firstName').value = getTranslation('first-name');
        document.getElementById('lastName').value = getTranslation('last-name');
        document.getElementById('email').value = getTranslation('test-email');
        document.getElementById('phone').value = getTranslation('test-phone');
        document.getElementById('address').value = getTranslation('test-address');
        document.getElementById('city').value = getTranslation('test-city');
        document.getElementById('province').value = 'beijing';
        document.getElementById('postalCode').value = getTranslation('test-postal-code');
    }
}

// 保存账户信息
function saveAccountInfo() {
    const formData = collectFormData();
    const address = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        province: formData.province,
        postalCode: formData.postalCode
    };
    
    let savedAddresses = JSON.parse(localStorage.getItem('savedAddresses')) || [];
    savedAddresses.unshift(address);
    
    // 最多保存5个地址
    if (savedAddresses.length > 5) {
        savedAddresses = savedAddresses.slice(0, 5);
    }
    
    localStorage.setItem('savedAddresses', JSON.stringify(savedAddresses));
    showNotification(getTranslation('address-saved'));
}

// 加载保存的地址
function loadSavedAddresses() {
    const savedAddresses = JSON.parse(localStorage.getItem('savedAddresses')) || [];
    
    if (savedAddresses.length > 0) {
        // 创建地址选择下拉框
        const addressSelect = document.createElement('select');
        addressSelect.innerHTML = `
            <option value="">${getTranslation('select-saved-address')}</option>
            ${savedAddresses.map((addr, index) => `
                <option value="${index}">${addr.firstName} ${addr.lastName} - ${addr.address}</option>
            `).join('')}
        `;
        
        addressSelect.addEventListener('change', function() {
            if (this.value !== '') {
                const address = savedAddresses[parseInt(this.value)];
                fillAddressForm(address);
            }
        });
        
        // 插入到表单顶部
        const firstSection = document.querySelector('.form-section');
        if (firstSection) {
            firstSection.insertBefore(addressSelect, firstSection.firstChild.nextSibling);
        }
    }
}

// 填充地址表单
function fillAddressForm(address) {
    document.getElementById('firstName').value = address.firstName;
    document.getElementById('lastName').value = address.lastName;
    document.getElementById('phone').value = address.phone;
    document.getElementById('address').value = address.address;
    document.getElementById('city').value = address.city;
    document.getElementById('province').value = address.province;
    document.getElementById('postalCode').value = address.postalCode;
}

// 更新订单摘要显示选中的商品列表
function updateOrderSummary() {
    const orderSummary = document.getElementById('order-summary');
    if (!orderSummary) return;
    
    const selectedItems = checkoutData.cart;
    const subtotal = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = calculateDeliveryFee();
    const tax = calculateTax(subtotal);
    const discount = subtotal * checkoutData.couponDiscount;
    const total = subtotal + deliveryFee + tax - discount;
    
    orderSummary.innerHTML = `
        <div class="order-items">
            <h3>${getTranslation('selected-items')}</h3>
            ${selectedItems.map(item => {
                const product = getProductById(item.id);
                const productName = product ? (product.name[currentLanguage] || product.name.zh) : 'Unknown Product';
                return `
                    <div class="order-item-summary">
                        <span class="item-name">${productName} × ${item.quantity}</span>
                        <span class="item-price">¥${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `;
            }).join('')}
        </div>
        <div class="order-totals">
            <div class="total-line">
                <span>${getTranslation('subtotal')}</span>
                <span>¥${subtotal.toFixed(2)}</span>
            </div>
            <div class="total-line">
                <span>${getTranslation('shipping')}</span>
                <span>${deliveryFee === 0 ? getTranslation('free') : '¥' + deliveryFee.toFixed(2)}</span>
            </div>
            <div class="total-line">
                <span>${getTranslation('tax')}</span>
                <span>¥${tax.toFixed(2)}</span>
            </div>
            ${discount > 0 ? `
                <div class="total-line discount">
                    <span>${getTranslation('discount')}</span>
                    <span>-¥${discount.toFixed(2)}</span>
                </div>
            ` : ''}
            <div class="total-line final-total">
                <span>${getTranslation('total')}</span>
                <span>¥${total.toFixed(2)}</span>
            </div>
        </div>
    `;
}

// 在页面加载完成后调用更新订单摘要
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        updateOrderSummary();
    }, 100);
});