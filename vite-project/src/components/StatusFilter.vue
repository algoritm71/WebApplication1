<script setup>
const props = defineProps({
  current: {
    type: String,
    required: true,
    validator: (v) => ['all', 'new', 'in-progress', 'done'].includes(v)
  }
})

const emit = defineEmits(['change'])

const statuses = [
  { value: 'all', label: 'Все' },
  { value: 'new', label: 'Новые' },
  { value: 'in-progress', label: 'В работе' },
  { value: 'done', label: 'Выполненные' }
]

function changeFilter(value) {
  emit('change', value)
}
</script>

<template>
  <div class="status-filter">
    <label class="filter-label">
      Показать:
      <select
        :value="current"
        @change="changeFilter($event.target.value)"
        class="filter-select"
      >
        <option
          v-for="status in statuses"
          :key="status.value"
          :value="status.value"
        >
          {{ status.label }}
        </option>
      </select>
    </label>
  </div>
</template>

<style scoped>
.status-filter {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 0.5rem;
  background: #fafafa;
  border-radius: 10px;
  border: 1px solid #e0e0e0;
}

.filter-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #555;
}

.filter-select {
  padding: 0.4rem 0.6rem;
  font-size: 0.8rem;
  border: 1.5px solid #e0e0e0;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  min-width: 100px;
}

.filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.15);
}
</style>
