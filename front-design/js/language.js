let currentLanguage = localStorage.getItem('language') || 'zh';

// 语言切换功能
const translations = {
    zh: {
                
        // 語言切換
        'language-toggle': 'EN',
        // 導航
        'logo': '軟體服務',
        'home': '首頁',
        'categories': '軟體服務',
        'strategy': '內容系統',
        'rpg': '部落格系統',
        'racing': '商城後台',
        'survival': '商城APP',
        'shopping-cart': '購物車',
        
        // 首頁
        'banner1-title': '企業內容管理系統',
        'banner1-desc': '專業的企業內容管理解決方案，助力數位轉型',
        'banner2-title': '智慧部落格系統',
        'banner2-desc': '現代化部落格平台，支援多使用者協作和SEO優化',
        'banner3-title': '電商後台系統',
        'banner3-desc': '完整的電商解決方案，支援多店鋪管理和資料分析',
        'shop-now': '立即購買',
        'featured-categories': '熱門服務',
        'view-all': '檢視全部',
        'hot-products': '熱門產品',
        
        // 商品
        'add-to-cart': '加入購物車',
        'buy-now': '立即購買',
        'reviews': '評價',
        'all-products': '所有產品',
        'sort-by': '排序：',
        'service-type': '服務類型',
        'deployment-platform': '部署平台',
        'standard-edition': '標準版',
        'professional-edition': '專業版',
        'enterprise-edition': '企業版',
        'pass': '客製版',
        'pc': '雲端部署',
        'mobile': '本地部署',
        'console': '混合部署',
        'web': 'SaaS服務',
        'default': '預設',
        'price-low-high': '價格從低到高',
        'price-high-low': '價格從高到低',
        'newest': '最新上架',
        'price-range': '價格範圍：',
        'all-prices': '所有價格',
        'size': '版本',
        'color': '類型',
        'black': '黑色',
        'white': '白色',
        'red': '紅色',
        'blue': '藍色',
        'quantity': '數量',
        
        // 商品詳情
        'description': '產品說明',
        'specifications': '技術規格',
        'shipping': '服務說明',
        'product-details': '產品詳情',
        'material': '服務類型：軟體系統',
        'care': '服務期：1年',
        'origin': '部署方式：雲端/本地/混合',
        'size-chart': '服務說明',
        'bust': '使用者數量',
        'waist': '服務費用',
        'hip': '附加功能',
        'length': '服務期限',
        'customer-reviews': '使用者評價',
        'shipping-info': '服務資訊',
        'standard-shipping': '標準服務',
        'standard-desc': '標準技術支援，7x24小時線上客服',
        'express-shipping': '高級服務',
        'express-desc': '優先技術支援，專屬客戶經理',
        'same-day': '企業級服務',
        'same-day-desc': '客製化解決方案，專屬技術團隊',
        'related-products': '相關產品',
        'free-shipping': '免費試用',
        'easy-returns': '30天退款保證',
        'quality-guarantee': '品質保證',
        
        // 購物車
        'cart-empty': '購物車是空的',
        'cart-empty-desc': '快去選擇您需要的軟體服務吧！',
        'continue-shopping': '繼續選購',
        'order-summary': '訂單摘要',
        'subtotal': '小計',
        'shipping': '服務費',
        'discount': '優惠',
        'total': '總計',
        'coupon': '優惠券',
        'coupon-placeholder': '請輸入優惠券代碼',
        'apply': '使用',
        'proceed-checkout': '安全購買',
        'accepted-payments': '支援的支付方式：',
        'you-may-like': '您可能喜歡',
        'quantity-exceed': '產品數量不能超過10件',
        'confirm-remove-item': '確定要移除這件產品嗎？',
        'item-removed': '產品已移除',
        'enter-coupon-code': '請輸入優惠券代碼',
        'applied': '已使用',
        'invalid-coupon': '無效的優惠券代碼',
        'confirm-clear-cart': '確定要清空購物車嗎？',
        'cart-cleared': '購物車已清空',
        'cart-saved-to-wishlist': '購物車產品已儲存到收藏夾',
        'select-items-to-remove': '請選擇要刪除的產品',
        'selected-items-removed': '選中產品已刪除',
        'coupon-applied': '優惠券已使用，享受{0}%折扣',
        'estimated-delivery': '預計交付時間：{0}',
        'confirm-remove-multiple': '確定要刪除{0}件產品嗎？',
        'locale-code': 'zh-TW',
        
        // 結帳
        'checkout': '結帳',
        'payment': '支付',
        'confirmation': '確認',
        'shipping-info': '服務資訊',
        'first-name': '姓名',
        'last-name': '姓氏',
        'email': '信箱',
        'phone': '手機號碼',
        'address': '詳細地址',
        'city': '城市',
        'province': '省份',
        'postal-code': '郵遞區號',
        'shipping-method': '服務方式',
        'payment-method': '支付方式',
        'credit-card': '信用卡',
        'card-number': '卡號',
        'expiry-date': '有效期',
        'cvv': 'CVV',
        'cardholder-name': '持卡人姓名',
        'order-notes': '訂單備註',
        'order-notes-placeholder': '如有特殊要求，請在此說明...',
        'tax': '稅費',
        'back-to-cart': '返回購物車',
        'place-order': '提交訂單',
        'secure-checkout': '安全結帳',
        'ssl-encrypted': 'SSL加密',
        
        // 頁尾
        'footer-desc': '專業的軟體服務提供商，為企業提供內容管理系統、部落格系統、電商後台等解決方案。',
        'quick-links': '快速連結',
        'about': '關於我們',
        'contact': '聯絡我們',
        'customer-service': '客戶服務',
        'returns': '退款政策',
        'size-guide': '服務指南',
        'faq': '常見問題',
        'follow-us': '關注我們',
        'all-rights': '版權所有',
        
        // 支付頁面
        'alipay': '支付寶',
        'wechat-pay': '微信支付',
        'icbc': '中國工商銀行',
        'company-name': 'XClub軟體服務有限公司',
        'account-number-value': '1234 5678 9012 3456 789',
        'alipay-qr': '支付寶二維碼',
        'wechat-qr': '微信支付二維碼',
        
        // 支付驗證訊息
        'payment-timeout': '支付超時',
        'payment-timeout-desc': '支付時間已過期，請重新下單',
        'select-payment-method': '請選擇支付方式',
        'payment-processing': '正在處理支付...',
        'payment-processing-desc': '請稍候，不要關閉頁面',
        'payment-success': '支付成功！',
        'payment-success-desc': '您的訂單已確認，我們將盡快為您發貨',
        'payment-failed': '支付失敗',
        'payment-failed-desc': '支付過程中出現錯誤，請重試',
        'valid-expiry-date': '請輸入有效的有效期',
        'valid-cvv': '請輸入有效的CVV',
        
        // 軟體服務資料
        'duration-30-days': '30天服務',
        'duration-90-days': '90天服務',
        'duration-180-days': '180天服務',
        'duration-7-days': '7天試用',
        'package-basic': '基礎版',
        'package-standard': '標準版',
        'package-premium': '高級版',
        'package-deluxe': '豪華版',
        'package-custom': '客製版',
        'benefit-double-support': '雙倍技術支援',
        'benefit-exclusive-modules': '專屬功能模組',
        'benefit-daily-updates': '每日技術更新',
        'benefit-vip-support': 'VIP技術支援',
        'benefit-unlimited-usage': '無限使用',
        'benefit-exclusive-content': '專屬內容管理',
        'benefit-priority-support': '優先技術支援',
        'benefit-member-training': '會員技術培訓',
        'user-licenses-1000': '1000使用者許可',
        'bonus-licenses-200': '+200使用者許可',
        'storage-1000gb': '1000GB儲存',
        'bonus-storage-100': '+100GB儲存',
        'storage-5000gb': '5000GB儲存',
        'bonus-storage-500': '+500GB儲存',
        'feature-exclusive-tools': '專屬開發工具',
        'feature-special-modules': '特殊功能模組',
        'feature-performance-boost': '效能提升',
        'feature-daily-updates': '每日技術更新',
        'feature-weekly-updates': '每週技術更新',
        'feature-optimization': '效能優化',
        'feature-limited-themes': '限定主題模板',
        
        // 商品名稱
        'product-galactic-monthly': '企業內容管理系統 - 標準版',
        'product-magic-diamonds': '智慧部落格系統 - 專業版',
        'product-racing-season': '電商後台系統 - 企業版',
        'product-martial-gold': '商城APP系統 - 客製版',
        'product-doomsday-survivor': '內容管理系統 - 高級版',
        'product-galactic-coins': '電商解決方案 - 完整版',
        
        // 列表頁面
        'product-added-to-cart': '商品已加入到購物車',
        'removed-from-wishlist': '已從收藏夾移除',
        'added-to-wishlist': '已加入到收藏夾',
        
        // 主應用
        'item-added-to-cart': '商品已加入到購物車',
        'service-added-to-cart': '軟體服務已加入到購物車',
        
        // 商品詳情頁
        'added-to-cart': '已加入到購物車',
        'select-appearance-version': '請選擇外觀和版本',
        'added-to-wishlist': '已加入到收藏夾',
        
        // 結帳頁面新增
        'checkout-title': '結帳 - XClub軟體服務',
        'select-province': '請選擇省份',
        'card-number-placeholder': '1234 5678 9012 3456',
        'expiry-date-placeholder': 'MM/YY',
        'cvv-placeholder': '123',
        'cardholder-name-placeholder': '持卡人姓名',
        'copyright': '© 2024 XClub Studio Limited',
        'free': '免費',
        'beijing': '北京',
        'shanghai': '上海',
        'guangdong': '廣東',
        'zhejiang': '浙江',
        'jiangsu': '江蘇',
        
        // 軟體服務詳情頁
        'service-type': '服務類型',
        'deployment-platform': '部署平台',
        'service-version': '服務版本',
        'user-capacity': '使用者容量',
        'storage-capacity': '儲存容量',
        'support-level': '支援級別',
        'update-frequency': '更新頻率',
        'training-included': '包含培訓',
        'customization-available': '支援客製',
        'api-access': 'API存取',
        'mobile-app': '行動應用',
        'analytics-dashboard': '分析面板',
        'multi-language': '多語言支援',
        'security-features': '安全特性',
        'backup-recovery': '備份恢復',
        'scalability': '可擴充性',
        'integration-options': '整合選項',
        'documentation': '技術文件',
        'community-support': '社群支援',
        'sla-guarantee': 'SLA保障',
        
        // 顏色名稱
        'color-red': '紅色',
        'color-blue': '藍色',
        'color-green': '綠色',
        'color-yellow': '黃色',
        'color-purple': '紫色',
        'color-orange': '橙色',
        'color-pink': '粉色',
        'color-brown': '棕色',
        'color-gray': '灰色',
        'color-black': '黑色',
        'color-white': '白色',
        'color-cyan': '青色',
        'color-magenta': '洋紅色',
        'color-lime': '酸橙色',
        'color-maroon': '栗色',
        'color-olive': '橄欖色',
        'color-navy': '海軍藍',
        'color-teal': '藍綠色',
        'color-silver': '銀色',
        'color-gold': '金色',
        
        // 新增缺失的翻譯詞條
        'account-name': '帳戶名稱',
        'account-number': '帳戶號碼',
        'alipay-instruction': '支付寶支付說明',
        'amount': '金額',
        'app': '應用',
        'bank-details': '銀行資訊',
        'bank-name': '銀行名稱',
        'bank-note': '銀行備註',
        'bank-transfer': '銀行轉帳',
        'benefit1': '優勢1',
        'benefit2': '優勢2',
        'benefit3': '優勢3',
        'benefit4': '優勢4',
        'benefits': '優勢',
        'billing-info': '帳單資訊',
        'blog': '部落格',
        'certified': '認證',
        'cloud': '雲服務',
        'cms': '內容管理系統',
        'confirm-payment': '確認支付',
        'currency': '貨幣',
        'custom': '自訂',
        'delivery': '交付',
        'deployment': '部署',
        'direct-payment': '直接支付',
        'encrypted': '加密',
        'express-service': '快速服務',
        'featured-services': '特色服務',
        'hot-services': '熱門服務',
        'hybrid': '混合',
        'learn-more': '了解更多',
        'membership': '會員',
        'minutes-complete': '分鐘完成',
        'onpremise': '本地部署',
        'order-items': '訂單項目',
        'payment-amount': '支付金額',
        'payment-description': '支付描述',
        'payment-details': '支付詳情',
        'please-wait': '請稍候',
        'points': '積分',
        'premium-desc': '高級服務描述',
        'premium-service': '高級服務',
        'price': '價格',
        'processing-payment': '正在處理支付',
        'purchase-now': '立即購買',
        'remove-selected': '刪除選中',
        'saas': 'SaaS服務',
        'scan-to-pay': '掃碼支付',
        'secure-payment': '安全支付',
        'select-all': '全選',
        'select-payment': '選擇支付方式',
        'service-level': '服務級別',
        'shop': '商店',
        'standard-service': '標準服務',
        'storage': '儲存',
        'support': '支援',
        'template': '模板',
        'total-amount': '總金額',
        'tutorials': '教程',
        'users': '使用者',
        'view-order': '檢視訂單',
        'wechat-instruction': '微信支付說明'
    },
    en: {
        // 语言切换
        'language-toggle': '中文',
        'color-gold': 'Gold',
        
        // 新增缺失的翻译词条
        'account-name': 'Account Name',
        'account-number': 'Account Number',
        'alipay-instruction': 'Alipay Payment Instructions',
        'amount': 'Amount',
        'app': 'App',
        'bank-details': 'Bank Details',
        'bank-name': 'Bank Name',
        'bank-note': 'Bank Note',
        'bank-transfer': 'Bank Transfer',
        'benefit1': 'Benefit 1',
        'benefit2': 'Benefit 2',
        'benefit3': 'Benefit 3',
        'benefit4': 'Benefit 4',
        'benefits': 'Benefits',
        'billing-info': 'Billing Information',
        'blog': 'Blog',
        'certified': 'Certified',
        'cloud': 'Cloud Service',
        'cms': 'Content Management System',
        'confirm-payment': 'Confirm Payment',
        'currency': 'Currency',
        'custom': 'Custom',
        'delivery': 'Delivery',
        'deployment': 'Deployment',
        'direct-payment': 'Direct Payment',
        'encrypted': 'Encrypted',
        'express-service': 'Express Service',
        'featured-services': 'Featured Services',
        'hot-services': 'Hot Services',
        'hybrid': 'Hybrid',
        'learn-more': 'Learn More',
        'membership': 'Membership',
        'minutes-complete': 'Minutes Complete',
        'onpremise': 'On-premise',
        'order-items': 'Order Items',
        'payment-amount': 'Payment Amount',
        'payment-description': 'Payment Description',
        'payment-details': 'Payment Details',
        'please-wait': 'Please Wait',
        'points': 'Points',
        'premium-desc': 'Premium Service Description',
        'premium-service': 'Premium Service',
        'price': 'Price',
        'processing-payment': 'Processing Payment',
        'purchase-now': 'Purchase Now',
        'remove-selected': 'Remove Selected',
        'saas': 'SaaS Service',
        'scan-to-pay': 'Scan to Pay',
        'secure-payment': 'Secure Payment',
        'select-all': 'Select All',
        'select-payment': 'Select Payment',
        'service-level': 'Service Level',
        'shop': 'Shop',
        'standard-service': 'Standard Service',
        'storage': 'Storage',
        'support': 'Support',
        'template': 'Template',
        'total-amount': 'Total Amount',
        'tutorials': 'Tutorials',
        'users': 'Users',
        'view-order': 'View Order',
        'wechat-instruction': 'WeChat Payment Instructions',

        // 导航
        'logo': 'Software Services',
        'home': 'Home',
        'categories': 'Software Services',
        'strategy': 'Content Systems',
        'rpg': 'Blog Systems',
        'racing': 'E-commerce Backend',
        'survival': 'E-commerce APP',
        'shopping-cart': 'Shopping Cart',
        
        // 首页
        'banner1-title': 'Enterprise Content Management System',
        'banner1-desc': 'Professional enterprise content management solutions for digital transformation',
        'banner2-title': 'Intelligent Blog System',
        'banner2-desc': 'Modern blog platform supporting multi-user collaboration and SEO optimization',
        'banner3-title': 'E-commerce Backend System',
        'banner3-desc': 'Complete e-commerce solution with multi-store management and data analytics',
        'shop-now': 'Buy Now',
        'featured-categories': 'Popular Services',
        'view-all': 'View All',
        'hot-products': 'Hot Products',
        
        // 商品
        'add-to-cart': 'Add to Cart',
        'buy-now': 'Buy Now',
        'reviews': 'Reviews',
        'all-products': 'All Products',
        'sort-by': 'Sort by:',
        'service-type': 'Service Type',
        'deployment-platform': 'Deployment Platform',
        'standard-edition': 'Standard Edition',
        'professional-edition': 'Professional Edition',
        'enterprise-edition': 'Enterprise Edition',
        'pass': 'Custom Edition',
        'pc': 'Cloud Deployment',
        'mobile': 'Local Deployment',
        'console': 'Hybrid Deployment',
        'web': 'SaaS Service',
        'default': 'Default',
        'price-low-high': 'Price: Low to High',
        'price-high-low': 'Price: High to Low',
        'newest': 'Newest',
        'price-range': 'Price Range:',
        'all-prices': 'All Prices',
        'size': 'Version',
        'color': 'Type',
        'black': 'Black',
        'white': 'White',
        'red': 'Red',
        'blue': 'Blue',
        'quantity': 'Quantity',
        
        // 商品详情
        'description': 'Description',
        'specifications': 'Specifications',
        'shipping': 'Fee',
        'product-details': 'Product Details',
        'material': 'Service Type: Software Subscription',
        'care': 'Validity: 30 days',
        'origin': 'Deployment: Cloud/Local/Hybrid',
        'size-chart': 'Service Guide',
        'bust': 'Recharge Amount',
        'waist': 'Recharge Value',
        'hip': 'Bonus Reward',
        'length': 'Validity Period',
        'customer-reviews': 'Customer Reviews',
        'shipping-info': 'Service Information',
        'standard-shipping': 'Standard Service',
        'standard-desc': 'Standard technical support, 7x24 online service',
        'express-shipping': 'Premium Service',
        'express-desc': 'Priority technical support, dedicated account manager',
        'same-day': 'Instant Delivery',
        'same-day-desc': 'Available for all software services, ¥25 service fee',
        'related-products': 'Related Products',
        'free-shipping': 'Free Bonus',
        'easy-returns': '7-Day Easy Refund',
        'quality-guarantee': 'Quality Guarantee',
        
        // 购物车
        'cart-empty': 'Your cart is empty',
        'cart-empty-desc': 'Go choose your software services!',
        'continue-shopping': 'Continue Shopping',
        'order-summary': 'Order Summary',
        'subtotal': 'Subtotal',
        'shipping': 'Fee',
        'discount': 'Discount',
        'total': 'Total',
        'coupon': 'Coupon',
        'coupon-placeholder': 'Enter coupon code',
        'apply': 'Apply',
        'proceed-checkout': 'Secure Checkout',
        'accepted-payments': 'Accepted Payments:',
        'you-may-like': 'You May Like',
        'quantity-exceed': 'Quantity cannot exceed 10',
        'confirm-remove-item': 'Are you sure you want to remove this item?',
        'item-removed': 'Item removed',
        'enter-coupon-code': 'Please enter coupon code',
        'applied': 'Applied',
        'invalid-coupon': 'Invalid coupon code',
        'confirm-clear-cart': 'Are you sure you want to clear the cart?',
        'cart-cleared': 'Cart cleared',
        'cart-saved-to-wishlist': 'Cart items saved to wishlist',
        'select-items-to-remove': 'Please select items to remove',
        'selected-items-removed': 'Selected items removed',
        'coupon-applied': 'Coupon applied, {0}% off',
        'estimated-delivery': 'Estimated delivery: {0}',
        'confirm-remove-multiple': 'Remove {0} items?',
        'locale-code': 'en-US',
        
        // 结账
        'checkout': 'Checkout',
        'payment': 'Payment',
        'confirmation': 'Confirmation',
        'shipping-info': 'Service Info',
        'first-name': 'First Name',
        'last-name': 'Last Name',
        'email': 'Email',
        'phone': 'Phone',
        'address': 'Address',
        'city': 'City',
        'province': 'Province',
        'postal-code': 'Postal Code',
        'shipping-method': 'Service Method',
        'payment-method': 'Payment Method',
        'credit-card': 'Credit Card',
        'card-number': 'Card Number',
        'expiry-date': 'Expiry Date',
        'cvv': 'CVV',
        'cardholder-name': 'Cardholder Name',
        'order-notes': 'Order Notes',
        'order-notes-placeholder': 'Special requirements...',
        'tax': 'Tax',
        'back-to-cart': 'Back to Cart',
        'place-order': 'Place Order',
        'secure-checkout': 'Secure Checkout',
        'ssl-encrypted': 'SSL Encrypted',
        
        // 页脚
        'footer-desc': 'Professional software service provider, offering content management systems, blog systems, e-commerce backend solutions and more.',
        'quick-links': 'Quick Links',
        'about': 'About Us',
        'contact': 'Contact Us',
        'customer-service': 'Customer Service',
        'returns': 'Refund Policy',
        'size-guide': 'Recharge Guide',
        'faq': 'FAQ',
        'follow-us': 'Follow Us',
        'all-rights': 'All Rights Reserved',
        
        // 支付页面
        'alipay': 'Alipay',
        'wechat-pay': 'WeChat Pay',
        'icbc': 'Industrial and Commercial Bank of China',
        'company-name': 'XClub Software Services Co., Ltd.',
        'account-number-value': '1234 5678 9012 3456 789',
        'alipay-qr': 'Alipay QR Code',
        'wechat-qr': 'WeChat Pay QR Code',
        
        // 支付验证消息
        'payment-timeout': 'Payment Timeout',
        'payment-timeout-desc': 'Payment time expired, please place order again',
        'select-payment-method': 'Please select payment method',
        'payment-processing': 'Processing Payment...',
        'payment-processing-desc': 'Please wait, do not close the page',
        'payment-success': 'Payment Successful!',
        'payment-success-desc': 'Your order is confirmed, we will ship it soon',
        'payment-failed': 'Payment Failed',
        'payment-failed-desc': 'An error occurred during payment, please try again',
        'valid-expiry-date': 'Please enter valid expiry date',
        'valid-cvv': 'Please enter valid CVV',
        
        // 软件服务数据
        'duration-30-days': '30 days service',
        'duration-90-days': '90 days service',
        'duration-180-days': '180 days service',
        'duration-7-days': '7 days trial',
        'package-basic': 'Basic',
        'package-standard': 'Standard',
        'package-premium': 'Premium',
        'package-deluxe': 'Deluxe',
        'package-custom': 'Custom',
        'benefit-double-support': 'Double Technical Support',
        'benefit-exclusive-modules': 'Exclusive Features',
        'benefit-daily-updates': 'Daily Updates',
        'benefit-vip-support': 'VIP Support',
        'benefit-unlimited-usage': 'Unlimited Usage',
        'benefit-exclusive-content': 'Exclusive Content',
        'benefit-priority-support': 'Priority Support',
        'benefit-member-training': 'Member Training',
        'user-licenses-1000': '1000 User Licenses',
        'bonus-licenses-200': '+200 User Licenses',
        'storage-1000gb': '1000GB Storage',
        'bonus-storage-100': '+100GB Storage',
        'storage-5000gb': '5000GB Storage',
        'bonus-storage-500': '+500GB Storage',
        'feature-exclusive-tools': 'Exclusive Tools',
        'feature-special-modules': 'Special Features',
        'feature-performance-boost': 'Performance Boost',
        'feature-daily-updates': 'Daily Updates',
        'feature-weekly-updates': 'Weekly Updates',
        'feature-optimization': 'Performance Optimization',
        'feature-limited-themes': 'Limited Themes',
        
        // 商品名称
        'product-galactic-monthly': 'Enterprise CMS - Standard Edition',
        'product-magic-diamonds': 'Intelligent Blog - Professional Edition',
        'product-racing-season': 'E-commerce Backend - Enterprise Edition',
        'product-martial-gold': 'Shop APP - Custom Edition',
        'product-doomsday-survivor': 'Content Management - Premium Edition',
        'product-galactic-coins': 'E-commerce Solution - Complete Edition',
        
        // 列表页面
        'product-added-to-cart': 'Product added to cart',
        'removed-from-wishlist': 'Removed from wishlist',
        'added-to-wishlist': 'Added to wishlist',
        
        // 主应用
        'item-added-to-cart': 'Item added to cart',
        'service-added-to-cart': 'Software service added to cart',
        
        // 商品详情页
        'added-to-cart': 'Added to cart',
        'select-appearance-version': 'Please select appearance and version',
        'added-to-wishlist': 'Added to wishlist',
        
        // 结账页面新增
        'checkout-title': 'Checkout - XClub Software Services',
        'select-province': 'Please select province',
        'card-number-placeholder': '1234 5678 9012 3456',
        'expiry-date-placeholder': 'MM/YY',
        'cvv-placeholder': '123',
        'cardholder-name-placeholder': 'Cardholder Name',
        'copyright': '© 2024 XClub Studio Limited',
        'free': 'Free',
        'beijing': 'Beijing',
        'shanghai': 'Shanghai',
        'guangdong': 'Guangdong',
        'zhejiang': 'Zhejiang',
        'jiangsu': 'Jiangsu',
        
        // 软件服务详情页
        'service-type': 'Service Type',
        'deployment-platform': 'Deployment Platform',
        'service-version': 'Service Version',
        'user-capacity': 'User Capacity',
        'storage-capacity': 'Storage Capacity',
        'support-level': 'Support Level',
        'update-frequency': 'Update Frequency',
        'training-included': 'Training Included',
        'customization-available': 'Customization Available',
        'api-access': 'API Access',
        'mobile-app': 'Mobile App',
        'analytics-dashboard': 'Analytics Dashboard',
        'multi-language': 'Multi-language Support',
        'security-features': 'Security Features',
        'backup-recovery': 'Backup & Recovery',
        'scalability': 'Scalability',
        'integration-options': 'Integration Options',
        'documentation': 'Documentation',
        'community-support': 'Community Support',
        'sla-guarantee': 'SLA Guarantee',
        
        // 颜色名称
        'color-red': 'Red',
        'color-blue': 'Blue',
        'color-green': 'Green',
        'color-yellow': 'Yellow',
        'color-purple': 'Purple',
        'color-orange': 'Orange',
        'color-pink': 'Pink',
        'color-brown': 'Brown',
        'color-gray': 'Gray',
        'color-black': 'Black',
        'color-white': 'White',
        'color-cyan': 'Cyan',
        'color-magenta': 'Magenta',
        'color-lime': 'Lime',
        'color-maroon': 'Maroon',
        'color-olive': 'Olive',
        'color-navy': 'Navy',
        'color-teal': 'Teal',
        'color-silver': 'Silver',
        'color-gold': 'Gold'

    }
};

// 切换语言
function toggleLanguage() {
    currentLanguage = currentLanguage === 'zh' ? 'en' : 'zh';
    localStorage.setItem('language', currentLanguage);
    updateLanguage();
    
    // 重新加载商品数据
    if (typeof loadFeaturedProducts === 'function') {
        loadFeaturedProducts();
    }
    if (typeof loadProducts === 'function') {
        loadProducts();
    }
    if (typeof loadProductDetails === 'function') {
        loadProductDetails();
    }
}

// 获取本地化语言代码
function getLocaleCode() {
    return currentLanguage === 'zh' ? 'zh-CN' : 'en';
}

// 获取日期格式化语言代码
function getDateLocaleCode() {
    return currentLanguage === 'zh' ? 'zh-CN' : 'en-US';
}

// 更新页面语言
function updateLanguage() {
    const langToggle = document.getElementById('current-lang');
    if (langToggle) {
        langToggle.textContent = getTranslation("language-toggle");
    }
    
    // 更新HTML lang属性
    document.documentElement.lang = getLocaleCode();
    
    // 更新所有带有data-key属性的元素
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-key');
        const translation = translations[currentLanguage][key];
        if (translation) {
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else if (element.tagName === 'IMG') {
                element.alt = translation;
            } else if (element.tagName === 'TITLE') {
                document.title = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // 更新带有data-key-placeholder属性的元素
    const placeholderElements = document.querySelectorAll('[data-key-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-key-placeholder');
        const translation = translations[currentLanguage][key];
        if (translation) {
            element.placeholder = translation;
        }
    });
    
    // 更新页面标题
    updatePageTitle();
}

// 更新页面标题
function updatePageTitle() {
    const titleMap = {
        'index.html': {
            zh: 'XClub软件服务 - 专业软件解决方案',
            en: 'XClub Software Services - Professional Solutions'
        },
        'category.html': {
            zh: 'XClub软件服务 - 解决方案分类',
            en: 'XClub Software Services - Solution Categories'
        },
        'solutions.html': {
            zh: 'XClub软件服务 - 软件解决方案',
            en: 'XClub Software Services - Software Solutions'
        },
        'product.html': {
            zh: '产品详情 - XClub软件服务',
            en: 'Product Details - XClub Software Services'
        },
        'cart.html': {
            zh: '购物车 - XClub软件服务',
            en: 'Shopping Cart - XClub Software Services'
        },
        'checkout.html': {
            zh: '结账 - XClub软件服务',
            en: 'Checkout - XClub Software Services'
        },
        'payment.html': {
            zh: '支付 - XClub软件服务',
            en: 'Payment - XClub Software Services'
        }
    };
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const pageTitle = titleMap[currentPage];
    
    if (pageTitle) {
        document.title = pageTitle[currentLanguage];
    }
}

// 获取翻译文本
function getTranslation(key) {
    return translations[currentLanguage][key] || key;
}

// 格式化文本（支持参数替换）
function formatText(key, ...args) {
    let text = getTranslation(key);
    args.forEach((arg, index) => {
        text = text.replace(`{${index}}`, arg);
    });
    return text;
}

// 初始化语言设置
function initializeLanguage() {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    }
    updateLanguage();
}

// 页面加载时初始化语言
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
});