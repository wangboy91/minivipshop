<template>
  <div>
    <h2>系统概览</h2>
    <a-row :gutter="16">
      <a-col :span="8">
        <a-card title="总用户数" :bordered="false">
          <p style="font-size: 24px; color: #1890ff">1,234</p>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="总商品数" :bordered="false">
          <p style="font-size: 24px; color: #52c41a">567</p>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="今日订单" :bordered="false">
          <p style="font-size: 24px; color: #faad14">89</p>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>
<script setup>
</script>
