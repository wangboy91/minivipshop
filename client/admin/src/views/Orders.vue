<template>
  <div>
    <a-table :dataSource="orders" :columns="columns" rowKey="id">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="getStatusColor(record.status)">{{ record.status }}</a-tag>
        </template>
        <template v-else-if="column.key === 'totalAmount'">
          ¥{{ record.totalAmount }}
        </template>
        <template v-else-if="column.key === 'action'">
          <a-button type="link" @click="viewOrder(record)">详情</a-button>
        </template>
      </template>
    </a-table>

    <a-modal v-model:open="isModalVisible" title="订单详情" :footer="null" width="800px">
      <div v-if="currentOrder">
        <a-descriptions title="基本信息" bordered>
          <a-descriptions-item label="订单号">{{ currentOrder.orderNo }}</a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-tag :color="getStatusColor(currentOrder.status)">{{ currentOrder.status }}</a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="总金额">¥{{ currentOrder.totalAmount }}</a-descriptions-item>
          <a-descriptions-item label="创建时间">{{ currentOrder.createdAt }}</a-descriptions-item>
        </a-descriptions>
        
        <a-divider />
        
        <h3>商品列表</h3>
        <a-table :dataSource="currentOrder.items" :columns="itemColumns" :pagination="false" rowKey="productId">
            <template #bodyCell="{ column, record }">
                 <template v-if="column.key === 'price'">¥{{ record.price }}</template>
                 <template v-if="column.key === 'total'">¥{{ record.price * record.quantity }}</template>
            </template>
        </a-table>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const orders = ref([
  { 
      id: '1', 
      orderNo: 'ORD20240101001', 
      userId: 'user1', 
      totalAmount: 2999, 
      status: 'Paid', 
      createdAt: '2024-01-01',
      items: [
          { productId: 1, productName: 'CMS System', price: 1999, quantity: 1 },
          { productId: 2, productName: 'Blog System', price: 1000, quantity: 1 }
      ]
  }
]);

const columns = [
  { title: '订单号', dataIndex: 'orderNo', key: 'orderNo' },
  { title: '用户ID', dataIndex: 'userId', key: 'userId' },
  { title: '总金额', key: 'totalAmount' },
  { title: '状态', key: 'status' },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
  { title: '操作', key: 'action' }
];

const itemColumns = [
    { title: '商品名称', dataIndex: 'productName', key: 'productName' },
    { title: '单价', key: 'price' },
    { title: '数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '小计', key: 'total' }
];

const isModalVisible = ref(false);
const currentOrder = ref(null);

const getStatusColor = (status) => {
    switch (status) {
        case 'Paid': return 'green';
        case 'Pending': return 'orange';
        case 'Cancelled': return 'red';
        default: return 'blue';
    }
};

const viewOrder = (order) => {
    currentOrder.value = order;
    isModalVisible.value = true;
};
</script>
