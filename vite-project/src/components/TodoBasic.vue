<script setup>
import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'todo-basic-tasks'

const newTaskText = ref('')
const tasks = ref([])
const editingTask = ref(null)
const editValue = ref('')

const STATUS_LIST = ['new', 'in-progress', 'done']
const STATUS_LABELS = {
  'new': 'Новая',
  'in-progress': 'В работе',
  'done': 'Выполнена'
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2)

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      tasks.value = JSON.parse(data)
    }
  } catch (e) {
    console.warn('Не удалось загрузить задачи из localStorage:', e)
  }
}

onMounted(() => {
  loadFromStorage()
})

watch(tasks, (newTasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
}, { deep: true })

function addTask() {
  const text = newTaskText.value.trim()
  if (!text) return
  tasks.value.push({
    id: generateId(),
    text,
    status: 'new',
    createdAt: new Date().toISOString()
  })
  newTaskText.value = ''
}

function removeTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

function changeStatus(task, event) {
  task.status = event.target.value
}

function startEdit(task) {
  editingTask.value = task.id
  editValue.value = task.text
}

function saveEdit(task) {
  const text = editValue.value.trim()
  if (text) task.text = text
  editingTask.value = null
  editValue.value = ''
}

function cancelEdit() {
  editingTask.value = null
  editValue.value = ''
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="task-container">
    <div class="task-header">
      <h2>TODO список (Базовый)</h2>
      <p class="task-desc">v-for · localStorage · статусы · редактирование</p>
    </div>

    <div class="add-task-form">
      <input
        type="text"
        v-model="newTaskText"
        @keyup.enter="addTask"
        placeholder="Новая задача..."
        class="task-input"
      />
      <button @click="addTask" class="btn btn-add" :disabled="!newTaskText.trim()">
        + Добавить
      </button>
    </div>

    <div class="tasks-list">
      <p v-if="tasks.length === 0" class="empty-state">Список пуст. Добавьте первую задачу!</p>

      <div
        v-for="task in tasks"
        :key="task.id"
        :class="['task-card', `status-${task.status}`]"
      >
        <template v-if="editingTask === task.id">
          <div class="edit-row">
            <input
              v-model="editValue"
              @keyup.enter="saveEdit(task)"
              @keyup.escape="cancelEdit"
              class="edit-input"
            />
            <button @click="saveEdit(task)" class="btn-mini btn-save">Сохранить</button>
            <button @click="cancelEdit()" class="btn-mini btn-cancel">Отмена</button>
          </div>
        </template>

        <template v-else>
          <div class="task-content">
            <span :class="['task-text', { done: task.status === 'done' }]">
              {{ task.text }}
            </span>
            <span class="task-date">{{ formatDate(task.createdAt) }}</span>
          </div>

          <div class="task-controls">
            <label class="status-select-label">
              Статус:
              <select :value="task.status" @change="changeStatus(task, $event)">
                <option v-for="status in STATUS_LIST" :key="status" :value="status">
                  {{ STATUS_LABELS[status] }}
                </option>
              </select>
            </label>
            <button @click="startEdit(task)" class="btn-mini btn-edit" title="Редактировать">Изменить</button>
            <button @click="removeTask(task.id)" class="btn-mini btn-remove" title="Удалить">Удалить</button>
          </div>
        </template>

        <div :class="['status-bar', task.status]"></div>
      </div>
    </div>

    <div class="tasks-summary">
      <span>Всего: <strong>{{ tasks.length }}</strong></span>
      <span>Новых: <strong>{{ tasks.filter(t => t.status === 'new').length }}</strong></span>
      <span>В работе: <strong>{{ tasks.filter(t => t.status === 'in-progress').length }}</strong></span>
      <span>Выполнено: <strong>{{ tasks.filter(t => t.status === 'done').length }}</strong></span>
    </div>

  </div>
</template>

<style scoped>
.task-container {
  max-width: 700px;
  margin: 0 auto;
}

.task-header {
  text-align: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
}

.task-header h2 {
  margin: 0 0 0.5rem;
  color: #333;
  font-size: 1.4rem;
}

.task-desc {
  margin: 0;
  color: #888;
  font-size: 0.9rem;
}

.add-task-form {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.task-input {
  flex: 1;
  padding: 0.85rem 1.15rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.task-input:focus {
  outline: none;
  border-color: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.12);
}

.btn-add {
  background: #10b981;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
  white-space: nowrap;
}

.btn-add:hover:not(:disabled) {
  background: #059669;
  transform: translateY(-1px);
}

.btn-add:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.empty-state {
  text-align: center;
  padding: 2.5rem;
  color: #999;
  background: #fafafa;
  border: 2px dashed #e0e0e0;
  border-radius: 12px;
  font-style: italic;
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.task-card {
  position: relative;
  background: white;
  border-radius: 10px;
  padding: 1rem 1.25rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  overflow: hidden;
  transition: box-shadow 0.2s;
}

.task-card:hover {
  box-shadow: 0 4px 14px rgba(0,0,0,0.1);
}

.status-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
}

.status-bar.new { background: #3b82f6; }
.status-bar.in-progress { background: #f59e0b; }
.status-bar.done { background: #10b981; }

.task-card.status-done {
  background: #f0fdf4;
}

.task-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.6rem;
}

.task-text {
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  flex: 1;
}

.task-text.done {
  text-decoration: line-through;
  color: #999;
}

.task-date {
  font-size: 0.75rem;
  color: #bbb;
  white-space: nowrap;
}

.task-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.status-select-label {
  font-size: 0.8rem;
  color: #777;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.status-select-label select {
  padding: 0.35rem 0.6rem;
  border: 1.5px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.8rem;
  background: white;
  cursor: pointer;
  color: #555;
}

.btn-mini {
  padding: 0.35rem 0.75rem;
  border: none;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}

.btn-edit {
  background: #eff6ff;
  color: #3b82f6;
}

.btn-edit:hover {
  background: #dbeafe;
  transform: scale(1.1);
}

.btn-remove {
  background: #fef2f2;
  color: #ef4444;
}

.btn-remove:hover {
  background: #fee2e2;
  transform: scale(1.1);
}

.btn-save {
  background: #f0fdf4;
  color: #10b981;
}

.btn-cancel {
  background: #f5f5f5;
  color: #999;
}

.edit-row {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.edit-input {
  flex: 1;
  padding: 0.5rem 0.75rem;
  border: 2px solid #10b981;
  border-radius: 8px;
  font-size: 0.95rem;
}

.edit-input:focus {
  outline: none;
}

.tasks-summary {
  display: flex;
  gap: 1.25rem;
  padding: 1rem;
  margin-top: 1.25rem;
  background: #f8f9fa;
  border-radius: 10px;
  font-size: 0.85rem;
  color: #666;
  flex-wrap: wrap;
}

.tasks-summary strong {
  color: #333;
}
</style>
