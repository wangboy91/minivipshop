// 购物车页面功能
let appliedCoupon = null;
let couponDiscount = 0;

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeCartPage();
});

// 初始化购物车页面
function initializeCartPage() {
    loadCartItems();
    setupCartEventListeners();
    loadRecommendedProducts();
}

// 设置事件监听器
function setupCartEventListeners() {
    // 优惠券应用
    const applyCouponBtn = document.querySelector('.coupon-input .btn-secondary');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCouponCode);
    }
    
    // 优惠券输入框回车事件
    const couponInput = document.getElementById('coupon-code');
    if (couponInput) {
        couponInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyCouponCode();
            }
        });
    }
}

// 加载购物车商品
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartSummary = document.getElementById('cart-summary');
    
    // 确保从localStorage重新读取购物车数据
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (currentCart.length === 0) {
        if (cartItemsContainer) cartItemsContainer.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'none';
        if (cartEmpty) cartEmpty.style.display = 'block';
        return;
    }
    
    if (cartItemsContainer) cartItemsContainer.style.display = 'block';
    if (cartSummary) cartSummary.style.display = 'block';
    if (cartEmpty) cartEmpty.style.display = 'none';
    
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = currentCart.map(item => createCartItemHTML(item)).join('');
    }
    
    updateCartSummary();
}

// 创建购物车商品HTML
function createCartItemHTML(item) {
    const product = getProductById(item.id);
    if (!product) return '';
    
    const productName = product.name[currentLanguage] || product.name.zh;
    const colorName = getAppearanceName(item.color);
    
    return `
        <div class="cart-item" data-id="${item.id}" data-color="${item.color}" data-size="${item.size}" data-theme="${item.theme}" data-version="${item.version}">
            <div class="item-checkbox">
                <input type="checkbox" class="item-select" onchange="updateCartSummary()">
            </div>
            <div class="item-image" style="background: linear-gradient(135deg, ${product.color}, ${product.color}dd); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem; font-weight: bold;">
                <div>💻</div>
            </div>
            <div class="item-details">
                <h3>${productName}</h3>
            </div>
            <div class="item-price">¥${item.price}</div>
            <div class="quantity-controls">
                <button class="qty-btn minus" onclick="updateItemQuantity(${item.id}, '${item.theme}', '${item.version}', ${item.quantity - 1})">-</button>
                <input type="number" class="qty-input" value="${item.quantity}" min="1" max="10" 
                       onchange="updateItemQuantity(${item.id}, '${item.theme}', '${item.version}', this.value)">
                <button class="qty-btn plus" onclick="updateItemQuantity(${item.id}, '${item.theme}', '${item.version}', ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item" onclick="removeCartItem(${item.id}, '${item.theme}', '${item.version}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
}

// 获取外观名称
function getAppearanceName(color) {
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
    
    const colorKey = colorKeys[color];
    return colorKey ? getTranslation(colorKey) : color;
}

// 更新商品数量
function updateItemQuantity(productId, theme, version, newQuantity) {
    const quantity = parseInt(newQuantity);
    
    if (quantity < 1) {
        removeCartItem(productId, theme, version);
        return;
    }
    
    if (quantity > 10) {
        showNotification(getTranslation('quantity-exceed'));
        return;
    }
    
    updateCartItemQuantity(productId, quantity);
    loadCartItems();
    updateCartSummary(); // 确保联动更新
}

// 移除购物车商品
function removeCartItem(productId, theme, version) {
    if (confirm(getTranslation('confirm-remove-item'))) {
        removeFromCart(productId);
        // 重新加载购物车数据
        loadCartItems();
        updateCartSummary(); // 确保联动更新
        showNotification(getTranslation('item-removed'));
    }
}

// 获取选中的购物车商品
function getSelectedCartItems() {
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    const selectedItems = [];
    
    const checkboxes = document.querySelectorAll('.item-select');
    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked && currentCart[index]) {
            selectedItems.push(currentCart[index]);
        }
    });
    
    return selectedItems;
}

// 更新购物车摘要
function updateCartSummary() {
    // 获取选中的商品
    const selectedItems = getSelectedCartItems();
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // 如果没有选中任何商品，使用全部商品
    const itemsToCalculate = selectedItems.length > 0 ? selectedItems : currentCart;
    const subtotal = calculateCartTotal(itemsToCalculate);
    const serviceFee = calculateServiceFee(subtotal);
    const discount = subtotal * couponDiscount;
    const total = subtotal + serviceFee - discount;
    
    // 更新显示
    const subtotalElement = document.getElementById('subtotal');
    const feeElement = document.getElementById('shipping-cost');
    const discountElement = document.getElementById('discount');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = `¥${subtotal.toFixed(2)}`;
    if (feeElement) feeElement.textContent = serviceFee === 0 ? getTranslation('free') : `¥${serviceFee.toFixed(2)}`;
    if (discountElement) discountElement.textContent = `-¥${discount.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `¥${total.toFixed(2)}`;
}

// 应用优惠券
function applyCouponCode() {
    const couponInput = document.getElementById('coupon-code');
    if (!couponInput) return;
    
    const code = couponInput.value.trim().toUpperCase();
    if (!code) {
        showNotification(getTranslation('enter-coupon-code'));
        return;
    }
    
    const discount = applyCoupon(code);
    
    if (discount > 0) {
        appliedCoupon = code;
        couponDiscount = discount;
        updateCartSummary(); // 确保联动更新
        couponInput.value = '';
        couponInput.disabled = true;
        
        const applyBtn = document.querySelector('.coupon-input .btn-secondary');
        if (applyBtn) {
            applyBtn.textContent = getTranslation('applied');
            applyBtn.disabled = true;
        }
        
        showNotification(formatText('coupon-applied', Math.round(discount * 100)));
    } else {
        showNotification(getTranslation('invalid-coupon'));
    }
}

// 继续结账
function proceedToCheckout() {
    // 获取选中的商品
    const selectedItems = getSelectedCartItems();
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (selectedItems.length === 0 && currentCart.length === 0) {
        showNotification(getTranslation('cart-empty'));
        return;
    }
    
    // 如果没有选中任何商品，使用全部商品
    const itemsToCheckout = selectedItems.length > 0 ? selectedItems : currentCart;
    
    // 获取选中商品的ID列表
    const productIds = itemsToCheckout.map(item => item.id).join(',');
    
    // 直接跳转到支付页面，传递商品ID参数
    window.location.href = `payment.html?productIds=${productIds}`;
}

// 加载推荐商品
function loadRecommendedProducts() {
    const recommendedGrid = document.getElementById('recommended-products-grid');
    if (!recommendedGrid) return;
    
    // 获取推荐商品（随机选择6个商品）
    const allProducts = getProducts();
    const shuffled = allProducts.sort(() => 0.5 - Math.random());
    const recommended = shuffled.slice(0, 6);
    
    recommendedGrid.innerHTML = recommended.map(product => createProductCard(product)).join('');
}

// 清空购物车
function clearCartConfirm() {
    if (confirm(getTranslation('confirm-clear-cart'))) {
        clearCart();
        loadCartItems();
        showNotification(getTranslation('cart-cleared'));
    }
}

// 保存购物车到收藏夹
function saveCartToWishlist() {
    if (cart.length === 0) {
        showNotification(getTranslation('cart-empty'));
        return;
    }
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    cart.forEach(item => {
        if (!wishlist.includes(item.id)) {
            wishlist.push(item.id);
        }
    });
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    showNotification(getTranslation('cart-saved-to-wishlist'));
}

// 计算预计到账时间
function calculateDeliveryTime() {
    const now = new Date();
    const deliveryDate = new Date(now.getTime() + (3 * 60 * 1000)); // 3分钟后
    
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    return deliveryDate.toLocaleDateString(getTranslation('locale-code'), options);
}

// 显示到账信息
function showDeliveryInfo() {
    const deliveryTime = calculateDeliveryTime();
    const message = formatText('estimated-delivery', deliveryTime);
    
    showNotification(message);
}

// 批量操作
function selectAllItems() {
    const checkboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
    const selectAllCheckbox = document.getElementById('select-all');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = selectAllCheckbox.checked;
    });
    
    updateCartSummary(); // 确保联动更新
}

// 删除选中的商品
function removeSelectedItems() {
    const selectedItems = document.querySelectorAll('.cart-item input[type="checkbox"]:checked');
    
    if (selectedItems.length === 0) {
        showNotification(getTranslation('select-items-to-remove'));
        return;
    }
    
    if (confirm(formatText('confirm-remove-multiple', selectedItems.length))) {
        selectedItems.forEach(checkbox => {
            const cartItem = checkbox.closest('.cart-item');
            const id = parseInt(cartItem.getAttribute('data-id'));
            const theme = cartItem.getAttribute('data-theme');
            const version = cartItem.getAttribute('data-version');
            
            removeFromCart(id);
        });
        
        loadCartItems();
        updateCartSummary(); // 确保联动更新
        showNotification(getTranslation('selected-items-removed'));
    }
}