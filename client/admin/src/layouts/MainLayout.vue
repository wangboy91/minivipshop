<template>
  <a-layout style="min-height: 100vh">
    <a-layout-sider v-model:collapsed="collapsed" collapsible>
      <div class="logo" style="height: 32px; margin: 16px; background: rgba(255, 255, 255, 0.3);" />
      <a-menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline" @click="handleMenuClick">
        <a-menu-item key="dashboard">
          <pie-chart-outlined />
          <span>仪表盘</span>
        </a-menu-item>
        <a-menu-item key="users">
          <user-outlined />
          <span>用户管理</span>
        </a-menu-item>
        <a-menu-item key="products">
          <desktop-outlined />
          <span>商品管理</span>
        </a-menu-item>
        <a-menu-item key="orders">
          <shopping-cart-outlined />
          <span>订单管理</span>
        </a-menu-item>
        <a-menu-item key="contents">
          <file-text-outlined />
          <span>内容管理</span>
        </a-menu-item>
        <a-menu-item key="translations">
          <global-outlined />
          <span>翻译管理</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="background: #fff; padding: 0" />
      <a-layout-content style="margin: 0 16px">
        <a-breadcrumb style="margin: 16px 0">
          <a-breadcrumb-item>首页</a-breadcrumb-item>
          <a-breadcrumb-item>{{ currentRouteName }}</a-breadcrumb-item>
        </a-breadcrumb>
        <div :style="{ padding: '24px', background: '#fff', minHeight: '360px' }">
          <router-view></router-view>
        </div>
      </a-layout-content>
      <a-layout-footer style="text-align: center">
        XClub Admin ©2024
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { PieChartOutlined, DesktopOutlined, UserOutlined, ShoppingCartOutlined, GlobalOutlined, FileTextOutlined } from '@ant-design/icons-vue';

const collapsed = ref(false);
const router = useRouter();
const route = useRoute();

const selectedKeys = ref([route.name || 'dashboard']);

const currentRouteName = computed(() => {
  const map = {
    dashboard: '仪表盘',
    users: '用户管理',
    products: '商品管理',
    orders: '订单管理',
    translations: '翻译管理',
    contents: '内容管理'
  };
  return map[route.name] || route.name;
});

const handleMenuClick = ({ key }) => {
  router.push({ name: key });
};
</script>
