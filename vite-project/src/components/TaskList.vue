<script setup>
import TaskCard from './TaskCard.vue'

const props = defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['remove', 'update'])

function handleRemove(id) {
  emit('remove', id)
}

function handleUpdate(updatedTask) {
  emit('update', updatedTask)
}
</script>

<template>
  <div class="task-list">
    <p v-if="tasks.length === 0" class="empty-list">
      Список задач пуст. Добавьте первую задачу!
    </p>

    <div
      v-for="task in tasks"
      :key="task.id"
      class="task-list-item"
    >
      <TaskCard
        :task="task"
        @remove="handleRemove"
        @update="handleUpdate"
      />
    </div>
  </div>
</template>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.empty-list {
  padding: 2rem;
  text-align: center;
  color: #999;
  font-style: italic;
}

.task-list-item {
  background: white;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  transition: background 0.15s;
}

.task-list-item:hover {
  background: #fafafa;
}
</style>
