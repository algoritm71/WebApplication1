import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todo', () => {
  const tasks = ref([])
  const filter = ref('all')

  const filteredTasks = computed(() => {
    if (filter.value === 'all') return tasks.value
    return tasks.value.filter(task => task.status === filter.value)
  })

  const counters = computed(() => ({
    new: tasks.value.filter(t => t.status === 'new').length,
    'in-progress': tasks.value.filter(t => t.status === 'in-progress').length,
    done: tasks.value.filter(t => t.status === 'done').length,
    total: tasks.value.length
  }))

  const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2)

  function addTask(text) {
    if (!text.trim()) return
    tasks.value.push({
      id: generateId(),
      text: text.trim(),
      status: 'new',
      createdAt: new Date().toISOString()
    })
  }

  function removeTask(id) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) tasks.value.splice(index, 1)
  }

  function updateTask(updatedTask) {
    const index = tasks.value.findIndex(t => t.id === updatedTask.id)
    if (index !== -1) {
      tasks.value.splice(index, 1, { ...tasks.value[index], ...updatedTask })
    }
  }

  function toggleStatus(id) {
    const task = tasks.value.find(t => t.id === id)
    if (!task) return
    const statusOrder = ['new', 'in-progress', 'done']
    const currentIndex = statusOrder.indexOf(task.status)
    task.status = statusOrder[(currentIndex + 1) % statusOrder.length]
  }

  function setFilter(newFilter) {
    filter.value = newFilter
  }

  function clearCompleted() {
    tasks.value = tasks.value.filter(t => t.status !== 'done')
  }

  return {
    tasks,
    filter,
    filteredTasks,
    counters,
    addTask,
    removeTask,
    updateTask,
    toggleStatus,
    setFilter,
    clearCompleted
  }
}, {
  persist: {
    key: 'todo-tasks',
    storage: localStorage,
    paths: ['tasks']
  }
})
