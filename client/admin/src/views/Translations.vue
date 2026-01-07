<template>
  <div>
    <div style="margin-bottom: 16px; display: flex; justify-content: space-between">
      <a-input-search
        v-model:value="searchText"
        placeholder="搜索键值或内容"
        style="width: 300px"
      />
      <a-button type="primary" @click="showModal()">新增翻译</a-button>
    </div>

    <a-table :dataSource="filteredData" :columns="columns" rowKey="key">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <a-button type="link" @click="showModal(record)">编辑</a-button>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:open="isModalVisible"
      title="编辑翻译"
      @ok="handleOk"
    >
      <a-form layout="vertical">
        <a-form-item label="键值 (Key)">
          <a-input v-model:value="formState.key" :disabled="!!editingItem" />
        </a-form-item>
        <a-form-item label="类别">
          <a-input v-model:value="formState.category" />
        </a-form-item>
        <a-form-item label="中文 (ZH)">
          <a-textarea v-model:value="formState.zh" :rows="2" />
        </a-form-item>
        <a-form-item label="英文 (EN)">
          <a-textarea v-model:value="formState.en" :rows="2" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { message } from 'ant-design-vue';

const translations = ref([
  { key: 'logo', zh: '软件服务', en: 'Software Services', category: '导航' },
  { key: 'home', zh: '首页', en: 'Home', category: '导航' },
]);

const searchText = ref('');
const isModalVisible = ref(false);
const editingItem = ref(null);

const formState = reactive({
  key: '',
  category: '',
  zh: '',
  en: ''
});

const columns = [
  { title: '键值 (Key)', dataIndex: 'key', key: 'key', width: '20%' },
  { title: '类别', dataIndex: 'category', key: 'category', width: '15%' },
  { title: '中文 (ZH)', dataIndex: 'zh', key: 'zh', width: '25%' },
  { title: '英文 (EN)', dataIndex: 'en', key: 'en', width: '25%' },
  { title: '操作', key: 'action' }
];

const filteredData = computed(() => {
  if (!searchText.value) return translations.value;
  const lower = searchText.value.toLowerCase();
  return translations.value.filter(item => 
    item.key.toLowerCase().includes(lower) || 
    item.zh.includes(lower) || 
    item.en.toLowerCase().includes(lower)
  );
});

const showModal = (item = null) => {
  editingItem.value = item;
  if (item) {
    formState.key = item.key;
    formState.category = item.category;
    formState.zh = item.zh;
    formState.en = item.en;
  } else {
    formState.key = '';
    formState.category = '';
    formState.zh = '';
    formState.en = '';
  }
  isModalVisible.value = true;
};

const handleOk = () => {
  if (editingItem.value) {
    const index = translations.value.findIndex(t => t.key === editingItem.value.key);
    if (index !== -1) {
      translations.value[index] = { ...formState };
    }
    message.success('更新成功');
  } else {
    translations.value.push({ ...formState });
    message.success('创建成功');
  }
  isModalVisible.value = false;
};
</script>
