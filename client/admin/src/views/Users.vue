<template>
  <div>
    <a-table :dataSource="users" :columns="columns" rowKey="id">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'role'">
          <a-tag :color="record.role === 'Admin' ? 'blue' : 'green'">{{ record.role }}</a-tag>
        </template>
        <template v-else-if="column.key === 'status'">
          <a-tag :color="record.status === 'Active' ? 'green' : 'red'">{{ record.status }}</a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" @click="editUser(record)">编辑</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <a-modal v-model:open="isModalVisible" title="编辑用户" @ok="handleOk">
      <a-form layout="vertical">
        <a-form-item label="用户名">
          <a-input v-model:value="formState.username" disabled />
        </a-form-item>
        <a-form-item label="邮箱">
          <a-input v-model:value="formState.email" disabled />
        </a-form-item>
        <a-form-item label="角色">
           <a-select v-model:value="formState.role">
             <a-select-option value="User">User</a-select-option>
             <a-select-option value="Admin">Admin</a-select-option>
           </a-select>
        </a-form-item>
        <a-form-item label="状态">
          <a-select v-model:value="formState.status">
            <a-select-option value="Active">Active</a-select-option>
            <a-select-option value="Disabled">Disabled</a-select-option>
          </a-select>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const users = ref([
  { id: '1', username: 'admin', email: 'admin@xclub.com', role: 'Admin', status: 'Active' },
  { id: '2', username: 'user1', email: 'user1@xclub.com', role: 'User', status: 'Active' }
]);

const columns = [
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '角色', key: 'role' },
  { title: '状态', key: 'status' },
  { title: '操作', key: 'action' }
];

const isModalVisible = ref(false);
const editingUser = ref(null);
const formState = reactive({
  username: '',
  email: '',
  role: '',
  status: ''
});

const editUser = (user) => {
  editingUser.value = user;
  formState.username = user.username;
  formState.email = user.email;
  formState.role = user.role;
  formState.status = user.status;
  isModalVisible.value = true;
};

const handleOk = () => {
  // Update logic here
  const index = users.value.findIndex(u => u.id === editingUser.value.id);
  if (index !== -1) {
    users.value[index].role = formState.role;
    users.value[index].status = formState.status;
  }
  isModalVisible.value = false;
};
</script>
