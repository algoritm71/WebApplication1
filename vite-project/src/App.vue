<script setup>
import { ref } from 'vue'
import UserCard from './components/UserCard.vue'
import TodoBasic from './components/TodoBasic.vue'
import TodoExtended from './components/TodoExtended.vue'

const activeTab = ref('task1')

const tabs = [
  { id: 'task1', label: 'UserCard' },
  { id: 'task2', label: 'TODO Basic' },
  { id: 'task3', label: 'TODO Extended' }
]
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>Vue 3 SPA</h1>
      <p class="subtitle">Composition API · Pinia · Vite</p>
    </header>

    <nav class="tabs-nav" role="tablist" aria-label="Выбор задания">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="['tab-btn', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
        :aria-selected="activeTab === tab.id"
        role="tab"
      >
        <span class="tab-label">{{ tab.label }}</span>
      </button>
    </nav>

    <main class="app-main">
      <UserCard v-if="activeTab === 'task1'" />

      <TodoBasic v-if="activeTab === 'task2'" />

      <TodoExtended v-if="activeTab === 'task3'" />
    </main>

    <footer class="app-footer">
      <p>Vue 3 + Vite + Pinia | Composition API &lt;script setup&gt;</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 1rem;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.app-header h1 {
  margin: 0 0 0.5rem;
  font-size: 1.8rem;
  font-weight: 700;
}

.subtitle {
  margin: 0;
  opacity: 0.9;
  font-size: 1rem;
}

.tabs-nav {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  flex-wrap: wrap;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  border-color: #667eea;
  color: #667eea;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.15);
}

.tab-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.app-main {
  flex: 1;
  padding: 2rem 1rem;
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.app-footer {
  text-align: center;
  padding: 1.5rem;
  color: #999;
  font-size: 0.85rem;
  border-top: 1px solid #e0e0e0;
  background: white;
}

@media (max-width: 600px) {
  .tabs-nav {
    padding: 0.75rem;
  }

  .tab-btn {
    padding: 0.6rem 1rem;
    font-size: 0.8rem;
  }

  .tab-label {
    display: none;
  }

  .app-header h1 {
    font-size: 1.4rem;
  }
}
</style>