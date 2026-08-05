<template>
  <div class="todo-list">
    <div class="todo-list__header">
      <ElInput
        v-model="newTodoTitle"
        placeholder="请输入任务标题"
        clearable
        maxlength="50"
        class="todo-list__input"
        @keyup.enter="handleAdd"
      />
      <ElButton
        type="primary"
        :loading="isAdding"
        :disabled="isAdding"
        @click="handleAdd"
      >
        新增
      </ElButton>
    </div>

    <ElTable
      :data="todos"
      row-key="id"
      class="todo-list__table"
    >
      <ElTableColumn prop="title" label="任务标题" min-width="200" />
      <ElTableColumn prop="done" label="完成状态" width="120">
        <template #default="{ row }">
          <ElTag :type="row.done ? 'success' : 'info'">
            {{ row.done ? '已完成' : '待办' }}
          </ElTag>
        </template>
      </ElTableColumn>
      <ElTableColumn prop="createdAt" label="创建时间" width="180" />
      <ElTableColumn label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <ElButton
            size="small"
            type="success"
            :disabled="row.done"
            @click="handleComplete(row)"
          >
            完成
          </ElButton>
          <ElButton
            size="small"
            type="danger"
            @click="handleDelete(row)"
          >
            删除
          </ElButton>
        </template>
      </ElTableColumn>
    </ElTable>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

interface TodoItem {
  id: string
  title: string
  done: boolean
  createdAt: string
}

const todos = ref<TodoItem[]>([
  {
    id: '1',
    title: '完成项目需求文档',
    done: false,
    createdAt: '2024-01-15 10:30:00',
  },
  {
    id: '2',
    title: '参加每日站会',
    done: true,
    createdAt: '2024-01-15 09:00:00',
  },
])

const newTodoTitle = ref('')
const isAdding = ref(false)

const handleAdd = async () => {
  if (isAdding.value) return

  const title = newTodoTitle.value.trim()
  if (!title) {
    ElMessage.warning('请输入任务标题')
    return
  }

  isAdding.value = true
  try {
    // 模拟异步操作
    await new Promise((resolve) => setTimeout(resolve, 300))

    todos.value.unshift({
      id: `${Date.now()}`,
      title,
      done: false,
      createdAt: new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }),
    })

    newTodoTitle.value = ''
    ElMessage.success('已添加')
  } catch {
    ElMessage.error('添加失败，请重试')
  } finally {
    isAdding.value = false
  }
}

const handleComplete = (row: TodoItem) => {
  row.done = true
  ElMessage.success('已完成')
}

const handleDelete = (row: TodoItem) => {
  todos.value = todos.value.filter((item) => item.id !== row.id)
  ElMessage.success('已删除')
}
</script>

<style scoped>
.todo-list {
  padding: 24px;
  max-width: 960px;
  margin: 0 auto;
}

.todo-list__header {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.todo-list__input {
  flex: 1;
}

.todo-list__table {
  width: 100%;
}
</style>