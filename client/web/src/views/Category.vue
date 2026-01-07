<template>
  <div class="category-page">
    <Header />
    <div class="container" style="padding: 20px 0;">
        <h2>{{ categoryTitle }}</h2>
        <div class="filters">
            <button @click="filterType('all')" :class="{ active: currentType === 'all' }">全部</button>
            <button @click="filterType('cms')" :class="{ active: currentType === 'cms' }">CMS</button>
            <button @click="filterType('blog')" :class="{ active: currentType === 'blog' }">Blog</button>
            <button @click="filterType('shop')" :class="{ active: currentType === 'shop' }">Shop</button>
        </div>
        
        <div class="product-grid">
            <div v-for="product in filteredProducts" :key="product.id" class="product-card">
                <div class="product-image">
                    <img :src="product.imageUrl || 'https://via.placeholder.com/200'" alt="Product">
                </div>
                <div class="product-info">
                    <h3>{{ product.name?.zh || product.name }}</h3>
                    <p class="price">¥ {{ product.price }}</p>
                    <button class="btn-primary" @click="addToCart(product)">加入购物车</button>
                </div>
            </div>
        </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

const route = useRoute();
const router = useRouter();
const currentType = ref('all');

// Mock data
const products = ref([
    { id: 1, name: { zh: '企业CMS' }, price: 1999, type: 'cms', imageUrl: '' },
    { id: 2, name: { zh: '个人博客' }, price: 599, type: 'blog', imageUrl: '' },
    { id: 3, name: { zh: '商城系统' }, price: 2999, type: 'shop', imageUrl: '' },
]);

const categoryTitle = computed(() => {
    const map = {
        all: '所有产品',
        cms: '内容管理系统',
        blog: '博客系统',
        shop: '商城系统'
    };
    return map[currentType.value];
});

const filteredProducts = computed(() => {
    if (currentType.value === 'all') return products.value;
    return products.value.filter(p => p.type === currentType.value);
});

const filterType = (type) => {
    currentType.value = type;
    router.replace({ query: { ...route.query, type } });
};

const addToCart = (product) => {
    alert(`Added ${product.name.zh} to cart!`);
    // Implement Pinia store logic later
};

onMounted(() => {
    if (route.query.type) {
        currentType.value = route.query.type;
    }
});
</script>

<style scoped>
.filters {
    margin-bottom: 20px;
}
.filters button {
    margin-right: 10px;
    padding: 5px 15px;
    border: 1px solid #ddd;
    background: #fff;
    cursor: pointer;
}
.filters button.active {
    background: #667eea;
    color: #fff;
    border-color: #667eea;
}
</style>
