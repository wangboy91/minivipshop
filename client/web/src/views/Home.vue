<template>
  <div class="home">
    <Header />
    
    <!-- 轮播图 -->
    <section class="hero-slider">
      <div class="slider-container">
        <div class="slide active" style="background: linear-gradient(135deg, #667eea, #764ba2);">
          <div class="slide-content">
            <h2 data-key="banner1-title">企业级内容管理系统</h2>
            <p data-key="banner1-desc">高效管理企业内容，提升工作效率</p>
            <div class="slide-buttons">
              <router-link to="/category" class="btn-primary" title="了解详情">
                <i class="fas fa-info-circle"></i>
                <span data-key="learn-more">了解详情</span>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 特色服务 -->
    <section class="categories">
      <div class="container">
        <h2 class="section-title" data-key="featured-services">核心产品</h2>
        <div class="category-grid">
          <div class="category-card" style="background: linear-gradient(135deg, #667eea, #764ba2);">
            <div class="category-overlay">
              <h3 data-key="cms">内容管理系统</h3>
              <router-link to="/category?type=cms" class="btn-secondary" data-key="view-all">了解详情</router-link>
            </div>
          </div>
          <div class="category-card" style="background: linear-gradient(135deg, #764ba2, #8e44ad);">
            <div class="category-overlay">
              <h3 data-key="blog">博客系统</h3>
              <router-link to="/category?type=blog" class="btn-secondary" data-key="view-all">了解详情</router-link>
            </div>
          </div>
          <div class="category-card" style="background: linear-gradient(135deg, #e74c3c, #27ae60);">
            <div class="category-overlay">
              <h3 data-key="shop">商城系统</h3>
              <router-link to="/category?type=shop" class="btn-secondary" data-key="view-all">了解详情</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门服务 -->
    <section class="featured-products">
      <div class="container">
        <h2 class="section-title" data-key="hot-services">热门服务</h2>
        <div class="product-grid">
          <!-- Mock Products -->
          <div v-for="i in 3" :key="i" class="product-card">
            <div class="product-image">
                <img src="https://via.placeholder.com/200" alt="Product">
            </div>
            <div class="product-info">
                <h3>示例商品 {{ i }}</h3>
                <p>¥ 999.00</p>
                <button class="btn-primary">加入购物车</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>
