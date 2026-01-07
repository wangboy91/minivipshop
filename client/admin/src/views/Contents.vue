<template>
  <div>
    <div style="margin-bottom: 16px; display: flex; justify-content: space-between">
      <a-button type="primary" @click="showModal()">发布新文章</a-button>
    </div>

    <a-table :dataSource="contents" :columns="columns" rowKey="id">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="record.status === 'Published' ? 'blue' : 'orange'">{{ record.status }}</a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" @click="showModal(record)">编辑</a-button>
            <a-button type="link" danger>删除</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <a-modal v-model:open="isModalVisible" :title="editingContent ? '编辑文章' : '发布新文章'" @ok="handleOk" width="800px">
      <a-form layout="vertical">
        <a-form-item label="标题">
          <a-input v-model:value="formState.title" />
        </a-form-item>
        <a-form-item label="作者">
          <a-input v-model:value="formState.author" />
        </a-form-item>
        <a-form-item label="状态">
          <a-select v-model:value="formState.status">
            <a-select-option value="Draft">草稿</a-select-option>
            <a-select-option value="Published">发布</a-select-option>
            <a-select-option value="Archived">归档</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="内容">
          <a-textarea v-model:value="formState.body" :rows="10" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const contents = ref([
  { id: 1, title: '如何选择合适的CMS', author: 'Admin', status: 'Published', publishDate: '2024-01-15' }
]);

const columns = [
  { title: '标题', dataIndex: 'title', key: 'title' },
  { title: '作者', dataIndex: 'author', key: 'author' },
  { title: '状态', key: 'status' },
  { title: '发布日期', dataIndex: 'publishDate', key: 'publishDate' },
  { title: '操作', key: 'action' }
];

const isModalVisible = ref(false);
const editingContent = ref(null);
const formState = reactive({
  title: '',
  author: '',
  status: 'Draft',
  body: ''
});

const showModal = (content = null) => {
  editingContent.value = content;
  if (content) {
    formState.title = content.title;
    formState.author = content.author;
    formState.status = content.status;
    formState.body = content.body || '';
  } else {
    formState.title = '';
    formState.author = '';
    formState.status = 'Draft';
    formState.body = '';
  }
  isModalVisible.value = true;
};

const handleOk = () => {
  // Save logic
  if (editingContent.value) {
    const index = contents.value.findIndex(c => c.id === editingContent.value.id);
    if (index !== -1) {
      contents.value[index] = { ...contents.value[index], ...formState };
    }
  } else {
    contents.value.push({
      id: contents.value.length + 1,
      ...formState,
      publishDate: new Date().toISOString().split('T')[0]
    });
  }
  isModalVisible.value = false;
};
</script>
