<template>
  <div class="cart-page">
    <Header />
    <div class="container" style="padding: 40px 0;">
      <h2>购物车</h2>
      <div v-if="cartItems.length > 0" class="cart-container">
        <table class="cart-table">
          <thead>
            <tr>
              <th>商品</th>
              <th>单价</th>
              <th>数量</th>
              <th>小计</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in cartItems" :key="item.id">
              <td>
                <div class="cart-product">
                  <img :src="item.imageUrl || 'https://via.placeholder.com/50'" alt="Product">
                  <span>{{ item.name }}</span>
                </div>
              </td>
              <td>¥ {{ item.price }}</td>
              <td>
                <div class="quantity-selector">
                  <button @click="item.quantity > 1 && item.quantity--">-</button>
                  <input type="number" v-model="item.quantity" min="1" readonly>
                  <button @click="item.quantity++">+</button>
                </div>
              </td>
              <td>¥ {{ item.price * item.quantity }}</td>
              <td><button class="btn-text" @click="removeItem(item.id)">删除</button></td>
            </tr>
          </tbody>
        </table>
        
        <div class="cart-summary">
          <div class="total">
            <span>总计:</span>
            <span class="amount">¥ {{ totalAmount }}</span>
          </div>
          <router-link to="/checkout" class="btn-primary btn-large">去结账</router-link>
        </div>
      </div>
      <div v-else class="empty-cart">
        <p>购物车是空的</p>
        <router-link to="/category" class="btn-primary">去购物</router-link>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

// Mock data
const cartItems = ref([
  { id: 1, name: '企业CMS', price: 1999, quantity: 1, imageUrl: '' },
  { id: 2, name: '个人博客', price: 599, quantity: 2, imageUrl: '' }
]);

const totalAmount = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const removeItem = (id) => {
  cartItems.value = cartItems.value.filter(item => item.id !== id);
};
</script>

<style scoped>
.cart-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}
.cart-table th, .cart-table td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}
.cart-product {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cart-product img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
}
.cart-summary {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 20px;
  margin-top: 20px;
}
.total .amount {
  font-size: 24px;
  color: #e74c3c;
  font-weight: bold;
  margin-left: 10px;
}
.btn-text {
  background: none;
  border: none;
  color: #e74c3c;
  cursor: pointer;
}
.quantity-selector {
  display: flex;
  align-items: center;
}
.quantity-selector button {
  width: 25px;
  height: 25px;
  border: 1px solid #ddd;
  background: #f5f5f5;
  cursor: pointer;
}
.quantity-selector input {
  width: 40px;
  height: 25px;
  text-align: center;
  border: 1px solid #ddd;
  border-left: none;
  border-right: none;
}
</style>
