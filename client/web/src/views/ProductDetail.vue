<template>
  <div class="product-detail-page">
    <Header />
    <div class="container" style="padding: 40px 0;">
      <div v-if="product" class="product-detail-container">
        <div class="product-image-large">
          <img :src="product.imageUrl || 'https://via.placeholder.com/400'" alt="Product Image">
        </div>
        <div class="product-info-large">
          <h1>{{ product.name?.zh || product.name }}</h1>
          <p class="price-large">¥ {{ product.price }}</p>
          <div class="description">
            <p>{{ product.description?.zh || '暂无描述' }}</p>
          </div>
          
          <div class="actions">
            <div class="quantity-selector">
              <button @click="quantity > 1 && quantity--">-</button>
              <input type="number" v-model="quantity" min="1">
              <button @click="quantity++">+</button>
            </div>
            <button class="btn-primary btn-large" @click="addToCart">加入购物车</button>
          </div>
        </div>
      </div>
      <div v-else class="loading">
        Loading...
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

const route = useRoute();
const product = ref(null);
const quantity = ref(1);

// Mock data fetch
onMounted(() => {
  const id = route.params.id;
  // Simulate API call
  setTimeout(() => {
    product.value = {
      id: id,
      name: { zh: '示例商品详情' },
      price: 1999,
      description: { zh: '这是一个非常棒的企业级内容管理系统，包含完整的功能模块。' },
      imageUrl: ''
    };
  }, 500);
});

const addToCart = () => {
  alert(`Added ${quantity.value} items to cart!`);
};
</script>

<style scoped>
.product-detail-container {
  display: flex;
  gap: 40px;
}
.product-image-large img {
  width: 400px;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
}
.product-info-large h1 {
  font-size: 32px;
  margin-bottom: 20px;
}
.price-large {
  font-size: 24px;
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 20px;
}
.actions {
  display: flex;
  gap: 20px;
  margin-top: 30px;
}
.quantity-selector {
  display: flex;
  align-items: center;
}
.quantity-selector button {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: #f5f5f5;
  cursor: pointer;
}
.quantity-selector input {
  width: 50px;
  height: 30px;
  text-align: center;
  border: 1px solid #ddd;
  border-left: none;
  border-right: none;
}
.btn-large {
  padding: 10px 40px;
  font-size: 18px;
}
</style>
