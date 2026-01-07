<template>
  <div>
    <div style="margin-bottom: 16px; display: flex; justify-content: space-between">
      <a-button type="primary" @click="showModal()">新增商品</a-button>
    </div>
    
    <a-table :dataSource="products" :columns="columns" rowKey="id">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'image'">
          <img v-if="record.imageUrl" :src="record.imageUrl" alt="product" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px" />
          <span v-else>无图片</span>
        </template>
        <template v-else-if="column.key === 'price'">
          ¥{{ record.price }}
        </template>
        <template v-else-if="column.key === 'status'">
          <a-tag :color="record.status === 'OnShelf' ? 'green' : 'red'">
            {{ record.status === 'OnShelf' ? '上架' : '下架' }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" @click="showModal(record)">编辑</a-button>
            <a-button type="link" danger>下架</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:open="isModalVisible"
      :title="editingProduct ? '编辑商品' : '新增商品'"
      @ok="handleOk"
      width="700px"
    >
      <a-form layout="vertical">
        <a-tabs v-model:activeKey="activeTab">
          <a-tab-pane key="1" tab="基本信息">
            <a-form-item label="价格">
              <a-input-number v-model:value="formState.price" prefix="¥" style="width: 100%" />
            </a-form-item>
            <a-form-item label="库存">
              <a-input-number v-model:value="formState.stock" style="width: 100%" />
            </a-form-item>
            <a-form-item label="状态">
              <a-select v-model:value="formState.status">
                <a-select-option value="OnShelf">上架</a-select-option>
                <a-select-option value="OffShelf">下架</a-select-option>
                <a-select-option value="OutOfStock">缺货</a-select-option>
              </a-select>
            </a-form-item>
            <a-form-item label="图片URL">
              <a-input v-model:value="formState.imageUrl" />
            </a-form-item>
            <div v-if="formState.imageUrl" style="margin-bottom: 24px">
              <p>图片预览：</p>
              <img :src="formState.imageUrl" alt="Preview" style="max-width: 100%; max-height: 200px; object-fit: contain; border: 1px solid #d9d9d9; padding: 4px" />
            </div>
          </a-tab-pane>
          <a-tab-pane key="2" tab="中文信息 (ZH)">
            <a-form-item label="商品名称 (中文)">
              <a-input v-model:value="formState.name_zh" />
            </a-form-item>
            <a-form-item label="商品描述 (中文)">
              <a-textarea v-model:value="formState.desc_zh" :rows="4" />
            </a-form-item>
          </a-tab-pane>
          <a-tab-pane key="3" tab="英文信息 (EN)">
            <a-form-item label="商品名称 (英文)">
              <a-input v-model:value="formState.name_en" />
            </a-form-item>
            <a-form-item label="商品描述 (英文)">
              <a-textarea v-model:value="formState.desc_en" :rows="4" />
            </a-form-item>
          </a-tab-pane>
        </a-tabs>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { message } from 'ant-design-vue';

// Mock data
const products = ref([
  { 
    id: 1, 
    name: { zh: '企业内容管理系统', en: 'Enterprise CMS' },
    price: 1999, 
    stock: 100, 
    status: 'OnShelf',
    imageUrl: 'https://via.placeholder.com/150?text=CMS'
  }
]);

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '图片', key: 'image', width: 80 },
  { title: '名称', key: 'name', customRender: ({ record }) => record.name?.zh || record.name },
  { title: '价格', key: 'price' },
  { title: '库存', dataIndex: 'stock', key: 'stock' },
  { title: '状态', key: 'status' },
  { title: '操作', key: 'action' }
];

const isModalVisible = ref(false);
const editingProduct = ref(null);
const activeTab = ref('1');

const formState = reactive({
  price: 0,
  stock: 0,
  status: 'OnShelf',
  imageUrl: '',
  name_zh: '',
  name_en: '',
  desc_zh: '',
  desc_en: ''
});

const showModal = (product = null) => {
  editingProduct.value = product;
  activeTab.value = '1';
  
  if (product) {
    formState.price = product.price;
    formState.stock = product.stock;
    formState.status = product.status;
    formState.imageUrl = product.imageUrl;
    formState.name_zh = product.name?.zh || '';
    formState.name_en = product.name?.en || '';
    // desc...
  } else {
    // Reset form
    formState.price = 0;
    formState.stock = 0;
    formState.status = 'OnShelf';
    formState.imageUrl = '';
    formState.name_zh = '';
    formState.name_en = '';
    formState.desc_zh = '';
    formState.desc_en = '';
  }
  
  isModalVisible.value = true;
};

const handleOk = () => {
  // Validate and Save
  if (editingProduct.value) {
    // Update logic
    const index = products.value.findIndex(p => p.id === editingProduct.value.id);
    if (index !== -1) {
      products.value[index] = {
        ...products.value[index],
        price: formState.price,
        stock: formState.stock,
        status: formState.status,
        imageUrl: formState.imageUrl,
        name: { zh: formState.name_zh, en: formState.name_en }
      };
    }
    message.success('更新成功');
  } else {
    // Create logic
    products.value.push({
      id: products.value.length + 1,
      price: formState.price,
      stock: formState.stock,
      status: formState.status,
      imageUrl: formState.imageUrl,
      name: { zh: formState.name_zh, en: formState.name_en }
    });
    message.success('创建成功');
  }
  isModalVisible.value = false;
};
</script>
