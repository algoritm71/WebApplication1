<script setup>
const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'remove'])

function handleRemove() {
  emit('remove', props.task.id)
}

function handleStatusChange(event) {
  emit('update', { ...props.task, status: event.target.value })
}
</script>

<template>
  <div :class="['task-card', { 'task-done': task.status === 'done' }]">
    <div class="card-header">
      <span class="task-text" :class="{ done: task.status === 'done' }">{{ task.text }}</span>
      <button
        @click="handleRemove"
        class="btn-remove-xs"
        title="Удалить задачу"
        aria-label="Удалить задачу"
      >
        Удалить
      </button>
    </div>

    <div class="card-actions">
      <select
        :value="task.status"
        @change="handleStatusChange"
        class="status-select-small"
      >
        <option value="new">Новая</option>
        <option value="in-progress">В работе</option>
        <option value="done">Выполнена</option>
      </select>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  position: relative;
  background: white;
  border-radius: 10px;
  padding: 0.875rem 1rem;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
  transition: all 0.15s ease;
}

.task-card:hover {
  box-shadow: 0 4px 10px rgba(0,0,0,0.06);
}

.task-card.task-done {
  background: #f0fdf4;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.task-text {
  flex: 1;
  font-size: 0.95rem;
  font-weight: 500;
  color: #333;
}

.task-text.done {
  text-decoration: line-through;
  color: #888;
}

.card-actions {
  display: flex;
  gap: 0.4rem;
  align-items: center;
  margin-top: 0.25rem;
}

.status-select-small {
  padding: 0.3rem 0.5rem;
  font-size: 0.75rem;
  border: 1.5px solid #e0e0e0;
  border-radius: 6px;
  background: white;
  cursor: pointer;
}

.status-select-small:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.15);
}

.btn-remove-xs {
  padding: 0.25rem 0.6rem;
  background: transparent;
  color: #dc2626;
  border: none;
  font-size: 0.8rem;
  cursor: pointer;
  border-radius: 6px;
}

.btn-remove-xs:hover {
  background: #fecaca;
}
</style>
