// 列表页面购物车功能
function addToCartFromList(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    

    // 添加视觉反馈
    const button = event.target.closest('.add-to-cart');
    if (button) {
        // 添加加载状态
        button.style.transform = 'scale(0.95)';
        button.style.opacity = '0.8';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.style.opacity = '1';
        }, 150);
    }
    
    // 调用添加到购物车函数
    addItemToCart(productId, 1);
    
    // 显示成功提示
    showNotification(getTranslation('product-added-to-cart'));
}

// 切换收藏状态
function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const button = event.target.closest('.btn-wishlist');
    const heartIcon = button.querySelector('i');
    
    if (wishlist.includes(productId)) {
        // 从收藏夹移除
        wishlist = wishlist.filter(id => id !== productId);
        heartIcon.className = 'far fa-heart';
        button.style.color = '';
        showNotification('已从收藏夹移除');
    } else {
        // 添加到收藏夹
        wishlist.push(productId);
        heartIcon.className = 'fas fa-heart';
        button.style.color = '#3498db';
        showNotification('已添加到收藏夹');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// 初始化收藏状态
function initializeWishlistStatus() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistButtons = document.querySelectorAll('.btn-wishlist');
    
    wishlistButtons.forEach(button => {
        const productCard = button.closest('.product-card');
        if (productCard) {
            const productId = parseInt(productCard.getAttribute('data-product-id'));
            if (wishlist.includes(productId)) {
                const heartIcon = button.querySelector('i');
                heartIcon.className = 'fas fa-heart';
                button.style.color = '#3498db';
            }
        }
    });
}

// 页面加载时初始化收藏状态
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeWishlistStatus, 100);
});