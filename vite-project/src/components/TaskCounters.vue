<script setup>
const props = defineProps({
  counters: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['clear-completed'])

function clearAllCompleted() {
  emit('clear-completed')
}

function statusColor(status) {
  switch (status) {
    case 'new': return 'status-new'
    case 'in-progress': return 'status-in-progress'
    case 'done': return 'status-done'
    default: return ''
  }
}
</script>

<template>
  <div class="task-counters">
    <div class="counter-group">
      <span class="counter-label">Всего:</span>
      <span class="counter-value">{{ counters.total }}</span>
    </div>

    <div class="counter-group">
      <span class="counter-label">Новые:</span>
      <span class="counter-value" :class="statusColor('new')">{{ counters.new }}</span>
    </div>

    <div class="counter-group">
      <span class="counter-label">В работе:</span>
      <span class="counter-value" :class="statusColor('in-progress')">{{ counters['in-progress'] }}</span>
    </div>

    <div class="counter-group">
      <span class="counter-label">Выполнено:</span>
      <span class="counter-value" :class="statusColor('done')">{{ counters.done }}</span>
    </div>

    <button
      v-if="counters.total > 0"
      @click="clearAllCompleted"
      class="btn-clear"
      title="Очистить выполненные"
    >
      Очистить выполненные ({{ counters.done }})
    </button>
  </div>
</template>

<style scoped>
.task-counters {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 10px;
  border: 1px solid #e0e0e0;
}

.counter-group {
  display: flex;
  flex-direction: column;
  min-width: 80px;
}

.counter-label {
  font-size: 0.7rem;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.counter-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin-top: 0.25rem;
}

.counter-value.status-new { color: #3b82f6; }
.counter-value.status-in-progress { color: #f59e0b; }
.counter-value.status-done { color: #10b981; }

.btn-clear {
  margin-left: auto;
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
  background: #6b7280;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-clear:hover {
  background: #4b5563;
}
</style>
