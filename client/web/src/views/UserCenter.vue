<template>
  <div class="user-center-page">
    <Header />
    <div class="container" style="padding: 40px 0;">
      <div class="user-layout">
        <aside class="sidebar">
          <div class="user-profile">
            <div class="avatar">U</div>
            <h3>User</h3>
          </div>
          <ul class="menu">
            <li class="active">我的订单</li>
            <li>账号设置</li>
            <li>退出登录</li>
          </ul>
        </aside>
        
        <main class="content">
          <h2>我的订单</h2>
          <div class="order-list">
            <div v-for="order in orders" :key="order.id" class="order-card">
              <div class="order-header">
                <span class="order-no">订单号: {{ order.orderNo }}</span>
                <span class="order-status" :class="order.status.toLowerCase()">{{ order.status }}</span>
              </div>
              <div class="order-items">
                <div v-for="item in order.items" :key="item.id" class="order-item">
                  <span>{{ item.productName }}</span>
                  <span>x {{ item.quantity }}</span>
                  <span>¥ {{ item.price }}</span>
                </div>
              </div>
              <div class="order-footer">
                <span class="date">{{ order.createdAt }}</span>
                <span class="total">总计: ¥ {{ order.totalAmount }}</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

const orders = ref([
  {
    id: 1,
    orderNo: 'ORD20240101001',
    status: 'Paid',
    createdAt: '2024-01-01',
    totalAmount: 2999,
    items: [
      { id: 1, productName: 'CMS System', quantity: 1, price: 1999 },
      { id: 2, productName: 'Blog System', quantity: 1, price: 1000 }
    ]
  },
  {
    id: 2,
    orderNo: 'ORD20240105002',
    status: 'Pending',
    createdAt: '2024-01-05',
    totalAmount: 1999,
    items: [
      { id: 3, productName: 'CMS System', quantity: 1, price: 1999 }
    ]
  }
]);
</script>

<style scoped>
.user-layout {
  display: flex;
  gap: 40px;
}
.sidebar {
  width: 250px;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  height: fit-content;
}
.user-profile {
  text-align: center;
  margin-bottom: 30px;
}
.avatar {
  width: 80px;
  height: 80px;
  background: #ddd;
  border-radius: 50%;
  margin: 0 auto 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: #666;
}
.menu {
  list-style: none;
  padding: 0;
}
.menu li {
  padding: 10px 15px;
  cursor: pointer;
  border-radius: 4px;
  margin-bottom: 5px;
}
.menu li:hover {
  background: #eee;
}
.menu li.active {
  background: #667eea;
  color: white;
}
.content {
  flex: 1;
}
.order-card {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}
.order-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}
.order-status.paid { color: green; }
.order-status.pending { color: orange; }

.order-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  color: #666;
}
.order-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  padding-top: 10px;
  border-top: 1px solid #eee;
  align-items: center;
}
.total {
  font-weight: bold;
  font-size: 18px;
  color: #e74c3c;
}
</style>
