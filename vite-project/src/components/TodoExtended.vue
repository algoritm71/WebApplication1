<script setup>
import { useTodoStore } from '../stores/todoStore'
import TaskForm from './TaskForm.vue'
import TaskList from './TaskList.vue'
import StatusFilter from './StatusFilter.vue'
import TaskCounters from './TaskCounters.vue'

const store = useTodoStore()
</script>

<template>
  <div class="task-container">
    <div class="task-header">
      <h2>TODO (Расширенный) — Pinia + Компоненты</h2>
      <p class="task-desc">Архитектура: store · props/emits · фильтрация · персистентность</p>
    </div>

    <TaskCounters :counters="store.counters" @clear-completed="store.clearCompleted" />

    <TaskForm @add="store.addTask" />

    <StatusFilter :current="store.filter" @change="store.setFilter" />

    <TaskList
      :tasks="store.filteredTasks"
      @remove="store.removeTask"
      @update="store.updateTask"
    />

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
</style>
