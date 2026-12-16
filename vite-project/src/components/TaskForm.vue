<script setup>
import { ref } from 'vue'

const text = ref('')

const emit = defineEmits(['add'])

function handleSubmit() {
  const trimmed = text.value.trim()
  if (!trimmed) return
  emit('add', trimmed)
  text.value = ''
}
</script>

<template>
  <div class="task-form">
    <div class="form-row">
      <input
        type="text"
        v-model="text"
        @keyup.enter="handleSubmit"
        placeholder="Что нужно сделать?"
        class="form-input"
        aria-label="Текст новой задачи"
      />
      <button
        @click="handleSubmit"
        :disabled="!text.trim()"
        class="btn btn-add"
        aria-label="Добавить задачу"
      >
        + Добавить
      </button>
    </div>
  </div>
</template>

<style scoped>
.task-form {
  margin-bottom: 1rem;
}

.form-row {
  display: flex;
  gap: 0.75rem;
}

.form-input {
  flex: 1;
  padding: 0.85rem 1.15rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
}

.btn-add {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.2s;
  white-space: nowrap;
}

.btn-add:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-add:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
