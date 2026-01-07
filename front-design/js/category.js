// 分类页面功能
let currentCategory = 'all';
let currentSort = 'default';
let currentPriceFilter = 'all';
let currentPage = 1;
let itemsPerPage = 12;
let filteredProducts = [];

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeCategoryPage();
});

// 初始化分类页面
function initializeCategoryPage() {
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    currentCategory = urlParams.get('type') || 'all';
    
    // 设置页面标题和面包屑
    updatePageInfo();
    
    // 设置事件监听器
    setupCategoryEventListeners();
    
    // 加载商品
    loadProducts();
    
    // 更新分类链接状态
    updateCategoryLinks();
}

// 设置事件监听器
function setupCategoryEventListeners() {
    // 排序选择
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            loadProducts();
        });
    }
    
    // 价格筛选
    const priceFilter = document.getElementById('price-filter');
    if (priceFilter) {
        priceFilter.addEventListener('change', function() {
            currentPriceFilter = this.value;
            loadProducts();
        });
    }
    
    // 分类链接
    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const type = this.getAttribute('data-type');
            if (type !== currentCategory) {
                currentCategory = type;
                currentPage = 1;
                updateCategoryLinks();
                updatePageInfo();
                loadProducts();
                
                // 更新URL
                const newUrl = type === 'all' ? 'category.html' : `category.html?type=${type}`;
                window.history.pushState({}, '', newUrl);
            }
        });
    });
    
    // 软件类型筛选
    const typeFilters = document.querySelectorAll('.size-filters input[type="checkbox"]');
    typeFilters.forEach(filter => {
        filter.addEventListener('change', function() {
            loadProducts();
        });
    });
    
    // 平台兼容性筛选
    const platformFilters = document.querySelectorAll('.color-filters input[type="checkbox"]');
    platformFilters.forEach(filter => {
        filter.addEventListener('change', function() {
            loadProducts();
        });
    });
    
    // 分页按钮
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                loadProducts();
                scrollToTop();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                loadProducts();
                scrollToTop();
            }
        });
    }
}

// 更新页面信息
function updatePageInfo() {
    const categoryTitle = document.getElementById('category-title');
    const currentCategoryBreadcrumb = document.getElementById('current-category');
    
    const categoryKeys = {
        'all': 'category-all',
        'cms': 'category-cms',
        'blog': 'category-blog',
        'ecommerce': 'category-ecommerce',
        'mobile': 'category-mobile'
    };
    
    const categoryKey = categoryKeys[currentCategory];
    if (categoryKey && categoryTitle) {
        categoryTitle.textContent = getTranslation(categoryKey);
    }
    
    if (categoryKey && currentCategoryBreadcrumb) {
        currentCategoryBreadcrumb.textContent = getTranslation(categoryKey);
    }
}

// 更新分类链接状态
function updateCategoryLinks() {
    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach(link => {
        const type = link.getAttribute('data-type');
        if (type === currentCategory) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// 加载商品
function loadProducts() {
    // 获取商品数据
    let products = getProductsByCategory(currentCategory);
    
    // 应用筛选
    products = applyFilters(products);
    
    // 应用排序
    products = applySorting(products);
    
    filteredProducts = products;
    
    // 分页
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageProducts = products.slice(startIndex, endIndex);
    
    // 渲染商品
    renderProducts(pageProducts);
    
    // 更新分页
    updatePagination();
}

// 应用筛选
function applyFilters(products) {
    let filtered = [...products];
    
    // 价格筛选
    if (currentPriceFilter !== 'all') {
        const [min, max] = currentPriceFilter.split('-').map(Number);
        if (max) {
            filtered = filtered.filter(product => product.price >= min && product.price <= max);
        } else {
            filtered = filtered.filter(product => product.price >= min);
        }
    }
    
    // 软件类型筛选
    const selectedTypes = Array.from(document.querySelectorAll('.size-filters input[type="checkbox"]:checked'))
        .map(input => input.value);
    
    if (selectedTypes.length > 0) {
        filtered = filtered.filter(product => 
            selectedTypes.includes(product.systemType)
        );
    }
    
    // 部署平台筛选
    const selectedPlatforms = Array.from(document.querySelectorAll('.color-filters input[type="checkbox"]:checked'))
        .map(input => input.value);
    
    if (selectedPlatforms.length > 0) {
        filtered = filtered.filter(product => 
            product.deployment && selectedPlatforms.includes(product.deployment)
        );
    }
    
    return filtered;
}

// 应用排序
function applySorting(products) {
    let sorted = [...products];
    
    switch (currentSort) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            // 假设ID越大越新
            sorted.sort((a, b) => b.id - a.id);
            break;
        default:
            // 默认排序，保持原有顺序
            break;
    }
    
    return sorted;
}

// 渲染商品
function renderProducts(products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    if (products.length === 0) {
        grid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search" style="font-size: 3rem; color: #6c757d; margin-bottom: 1rem;"></i>
                <h3>${getTranslation('no-software-items')}</h3>
                <p>${getTranslation('adjust-filters')}</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = products.map(product => createProductCard(product)).join('');
}

// 更新分页
function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const pageNumbers = document.getElementById('page-numbers');
    
    // 更新按钮状态
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    }
    
    // 更新页码
    if (pageNumbers) {
        let paginationHTML = '';
        
        // 计算显示的页码范围
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, currentPage + 2);
        
        // 确保至少显示5个页码（如果总页数足够）
        if (endPage - startPage < 4) {
            if (startPage === 1) {
                endPage = Math.min(totalPages, startPage + 4);
            } else {
                startPage = Math.max(1, endPage - 4);
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <span class="page-number ${i === currentPage ? 'active' : ''}" 
                      onclick="goToPage(${i})">${i}</span>
            `;
        }
        
        pageNumbers.innerHTML = paginationHTML;
    }
}

// 跳转到指定页面
function goToPage(page) {
    currentPage = page;
    loadProducts();
    scrollToTop();
}

// 滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 清除所有筛选
function clearAllFilters() {
    // 重置价格筛选
    const priceFilter = document.getElementById('price-filter');
    if (priceFilter) {
        priceFilter.value = 'all';
        currentPriceFilter = 'all';
    }
    
    // 重置软件类型筛选
    const typeFilters = document.querySelectorAll('.size-filters input[type="checkbox"]');
    typeFilters.forEach(filter => {
        filter.checked = false;
    });
    
    // 重置部署平台筛选
    const platformFilters = document.querySelectorAll('.color-filters input[type="checkbox"]');
    platformFilters.forEach(filter => {
        filter.checked = false;
    });
    
    // 重置排序
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.value = 'default';
        currentSort = 'default';
    }
    
    // 重置页码
    currentPage = 1;
    
    // 重新加载商品
    loadProducts();
}

// 获取当前筛选状态
function getCurrentFilters() {
    return {
        category: currentCategory,
        sort: currentSort,
        priceFilter: currentPriceFilter,
        page: currentPage
    };
}

// 设置筛选状态
function setFilters(filters) {
    if (filters.category) currentCategory = filters.category;
    if (filters.sort) currentSort = filters.sort;
    if (filters.priceFilter) currentPriceFilter = filters.priceFilter;
    if (filters.page) currentPage = filters.page;
    
    loadProducts();
}