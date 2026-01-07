<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-logo">
        <router-link to="/" data-key="logo">軟體服務</router-link>
      </div>
      <ul class="nav-menu" :class="{ active: isMenuOpen }">
        <li class="nav-item">
          <router-link to="/" class="nav-link" data-key="home">首页</router-link>
        </li>
        <li class="nav-item dropdown">
          <router-link to="/category" class="nav-link" data-key="categories">产品服务</router-link>
          <ul class="dropdown-menu">
            <li><router-link to="/category?type=cms" data-key="cms">内容管理系统</router-link></li>
            <li><router-link to="/category?type=blog" data-key="blog">博客系统</router-link></li>
            <li><router-link to="/category?type=shop" data-key="shop">商城系统</router-link></li>
            <li><router-link to="/category?type=app" data-key="app">移动应用</router-link></li>
          </ul>
        </li>
        <li class="nav-item">
          <router-link to="/cart" class="nav-link">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-count">0</span>
          </router-link>
        </li>
        <li class="nav-item">
          <button class="lang-toggle" @click="toggleLanguage">
            <span id="current-lang">{{ locale === 'en' ? 'EN' : 'ZH' }}</span>
          </button>
        </li>
      </ul>
      <div class="hamburger" @click="isMenuOpen = !isMenuOpen">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

const isMenuOpen = ref(false);
const { locale } = useI18n();

const toggleLanguage = () => {
  locale.value = locale.value === 'en' ? 'zh' : 'en';
};
</script>
