<script setup>
import { ref } from 'vue'

const userName = ref('')
const showGreeting = ref(false)
const userPhoto = ref(null)
const photoPreview = ref(null)
const photoInput = ref(null)

function handleShowClick() {
  if (userName.value.trim()) {
    showGreeting.value = true
  }
}

function handlePhotoUpload(event) {
  const file = event.target.files[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    alert('Пожалуйста, выберите изображение')
    return
  }

  if (file.size > 5 * 1024 * 1024) {
    alert('Файл слишком большой. Максимум 5 МБ')
    return
  }

  const reader = new FileReader()
  reader.onload = (e) => {
    photoPreview.value = e.target.result
    userPhoto.value = file
  }
  reader.readAsDataURL(file)
}

function handlePhotoRemove() {
  userPhoto.value = null
  photoPreview.value = null
  if (photoInput.value) photoInput.value.value = ''
}
</script>

<template>
  <div class="task-container">
    <div class="task-header">
      <h2>Интерактивная карточка пользователя</h2>
      <p class="task-desc">Демонстрация v-model, v-if, @click, загрузка файлов</p>
    </div>

    <div class="user-card">
      <div class="card-section form-section">
        <h3>Ввод данных</h3>

        <div class="form-group">
          <label for="name-input">Ваше имя:</label>
          <input
            id="name-input"
            type="text"
            v-model="userName"
            @keyup.enter="handleShowClick"
            placeholder="Введите имя..."
            class="form-input"
          />
        </div>

        <button
          @click="handleShowClick"
          :disabled="!userName.trim()"
          class="btn btn-primary"
        >
          Показать приветствие
        </button>

        <div class="form-group photo-upload">
          <label>Загрузить фото:</label>
          <div class="file-input-wrapper">
            <input
              ref="photoInput"
              id="photo-input"
              type="file"
              accept="image/*"
              @change="handlePhotoUpload"
              class="file-input"
              hidden
            />
            <label for="photo-input" class="btn btn-secondary file-label">
              Выбрать файл
            </label>
            <span v-if="userPhoto" class="file-name">{{ userPhoto.name }}</span>
          </div>

          <button
            v-if="userPhoto"
            @click="handlePhotoRemove"
            class="btn btn-danger btn-sm"
          >
            Удалить фото
          </button>
        </div>
      </div>

      <div class="card-section output-section">
        <h3>Результат</h3>

        <div v-if="showGreeting && userName.trim()" class="greeting">
          <span class="greeting-text">Привет, </span>
          <span class="greeting-name">{{ userName }}</span>
          <span class="greeting-excl">!</span>
        </div>

        <div v-else-if="showGreeting" class="greeting empty">
          Пожалуйста, введите имя
        </div>

        <div v-else class="greeting placeholder">
          Нажмите кнопку «Показать приветствие»
        </div>

        <div class="photo-container">
          <div v-if="photoPreview" class="photo-wrapper">
            <img :src="photoPreview" :alt="userPhoto?.name || 'Фото пользователя'" class="user-photo" />
          </div>

          <div v-else class="photo-placeholder">
            <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
            <span class="placeholder-text">Фото не загружено</span>
            <span class="placeholder-hint">Выберите файл выше</span>
          </div>
        </div>
      </div>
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

.user-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  min-height: 400px;
}

.card-section {
  padding: 1.5rem;
}

.card-section h3 {
  margin: 0 0 1.25rem;
  font-size: 1rem;
  color: #555;
  font-weight: 600;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #f0f0f0;
}

.form-section {
  background: #fafafa;
  border-right: 1px solid #f0f0f0;
}

.output-section {
  background: white;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  color: #555;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-secondary {
  background: #f0f0f0;
  color: #555;
  border: 2px solid #e0e0e0;
}

.btn-secondary:hover {
  background: #e8e8e8;
  border-color: #d0d0d0;
}

.btn-danger {
  background: #fee2e2;
  color: #dc2626;
}

.btn-danger:hover {
  background: #fecaca;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

.file-input-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.file-input {
  position: absolute;
  width: 0.1px;
  height: 0.1px;
  opacity: 0;
}

.file-label {
  cursor: pointer;
  white-space: nowrap;
}

.file-name {
  font-size: 0.85rem;
  color: #888;
  background: #f5f5f5;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
}

.greeting {
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  font-size: 1.25rem;
  line-height: 1.5;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.greeting-text {
  color: #555;
}

.greeting-name {
  color: #667eea;
  font-weight: 700;
  margin: 0 0.25rem;
}

.greeting-excl {
  color: #555;
}

.greeting.empty {
  background: #fff3cd;
  color: #856404;
  border: 1px solid #ffeeba;
}

.greeting.placeholder {
  background: #f8f9fa;
  color: #999;
  font-style: italic;
}

.photo-container {
  margin-top: 1.5rem;
}

.photo-wrapper {
  display: flex;
  justify-content: center;
}

.user-photo {
  max-width: 100%;
  max-height: 250px;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
  object-fit: cover;
}

.photo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #f0f0f0 100%);
  border-radius: 10px;
  border: 2px dashed #ddd;
  min-height: 150px;
  color: #999;
  text-align: center;
}

.placeholder-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 0.75rem;
  opacity: 0.6;
}

.placeholder-text {
  font-size: 1rem;
  font-weight: 500;
  color: #777;
  margin-bottom: 0.25rem;
}

.placeholder-hint {
  font-size: 0.8rem;
  color: #aaa;
}

@media (max-width: 700px) {
  .user-card {
    grid-template-columns: 1fr;
  }

  .form-section {
    border-right: none;
    border-bottom: 1px solid #f0f0f0;
  }
}
</style>
