<template>
  <div class="checkout-page">
    <Header />
    <div class="container" style="padding: 40px 0;">
      <h2>结账</h2>
      <div class="checkout-container">
        <div class="checkout-form">
          <h3>联系信息</h3>
          <div class="form-group">
            <label>姓名</label>
            <input type="text" v-model="form.name" placeholder="请输入姓名">
          </div>
          <div class="form-group">
            <label>邮箱</label>
            <input type="email" v-model="form.email" placeholder="请输入邮箱">
          </div>
          
          <h3>支付方式</h3>
          <div class="payment-methods">
            <label>
              <input type="radio" v-model="form.paymentMethod" value="CreditCard"> 信用卡
            </label>
            <label>
              <input type="radio" v-model="form.paymentMethod" value="Alipay"> 支付宝
            </label>
            <label>
              <input type="radio" v-model="form.paymentMethod" value="WeChat"> 微信支付
            </label>
          </div>
        </div>
        
        <div class="order-summary">
          <h3>订单摘要</h3>
          <div class="summary-item" v-for="item in cartItems" :key="item.id">
            <span>{{ item.name }} x {{ item.quantity }}</span>
            <span>¥ {{ item.price * item.quantity }}</span>
          </div>
          <div class="divider"></div>
          <div class="summary-total">
            <span>总计</span>
            <span class="amount">¥ {{ totalAmount }}</span>
          </div>
          <button class="btn-primary btn-block" @click="submitOrder">提交订单</button>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

const router = useRouter();

// Mock data (should come from store)
const cartItems = ref([
  { id: 1, name: '企业CMS', price: 1999, quantity: 1 },
  { id: 2, name: '个人博客', price: 599, quantity: 2 }
]);

const totalAmount = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const form = reactive({
  name: '',
  email: '',
  paymentMethod: 'CreditCard'
});

const submitOrder = () => {
  if (!form.name || !form.email) {
    alert('请填写完整信息');
    return;
  }
  // API Call to create order
  alert('订单提交成功！');
  router.push('/user/orders');
};
</script>

<style scoped>
.checkout-container {
  display: flex;
  gap: 40px;
}
.checkout-form {
  flex: 2;
}
.order-summary {
  flex: 1;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  height: fit-content;
}
.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
.payment-methods {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}
.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.divider {
  height: 1px;
  background: #ddd;
  margin: 15px 0;
}
.summary-total {
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 20px;
}
.btn-block {
  width: 100%;
  padding: 12px;
}
</style>
