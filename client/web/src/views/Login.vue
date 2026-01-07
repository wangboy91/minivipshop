<template>
  <div class="login-page">
    <Header />
    <div class="container" style="padding: 60px 0; display: flex; justify-content: center;">
      <div class="auth-card">
        <h2>登录</h2>
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label>用户名</label>
            <input type="text" v-model="form.username" required>
          </div>
          <div class="form-group">
            <label>密码</label>
            <input type="password" v-model="form.password" required>
          </div>
          <button type="submit" class="btn-primary btn-block">登录</button>
        </form>
        <p class="auth-link">
          还没有账号？ <router-link to="/register">立即注册</router-link>
        </p>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

const router = useRouter();
const form = reactive({
  username: '',
  password: ''
});

const handleLogin = () => {
  console.log('Login', form);
  // Call API
  alert('登录成功 (Mock)');
  router.push('/user');
};
</script>

<style scoped>
.auth-card {
  width: 400px;
  padding: 40px;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.auth-card h2 {
  text-align: center;
  margin-bottom: 30px;
}
.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 5px;
}
.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
.btn-block {
  width: 100%;
  padding: 12px;
  font-size: 16px;
}
.auth-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
}
</style>
