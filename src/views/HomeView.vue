<script setup lang="ts">
import { useBugStore } from '../stores/bugStore'
import { ref, computed } from 'vue'
import { useCategoryStore } from '../stores/categoryStore'
import { useAuthStore } from '../stores/authStore'

const bugStore = useBugStore()
const categoryStore = useCategoryStore()
const authStore = useAuthStore()

const isLead = computed(() => authStore.userRole === 'lead')

const newCategory = ref('')
function add() {
  categoryStore.addCategory(newCategory.value)
  newCategory.value = ''
}
</script>

<template>
  <div class="home-container">
    <section class="intro">
      <h1>Accueil</h1>
      <p>Bienvenue sur la plateforme de gestion des bogues.</p>
    </section>

    <section v-if="isLead" class="lead-section">
      <div class="card">
        <h2>Contrôle de création de bogues</h2>
        <button @click="bugStore.toggleBugCreationBlock">
          {{
            bugStore.isBugCreationBlocked
              ? 'Débloquer la création de bogues'
              : 'Bloquer la création de bogues'
          }}
        </button>
      </div>

      <div class="card">
        <h2>Alertes critiques</h2>
        <div class="button-row">
          <button @click="bugStore.triggerCriticalAlert">Déclencher une alerte critique</button>
          <button @click="bugStore.clearCriticalAlert">Réinitialiser</button>
        </div>
      </div>

      <div class="card">
        <h2>Ajouter une catégorie de bogue</h2>
        <form @submit.prevent="add" class="category-form">
          <input v-model="newCategory" placeholder="Nouvelle catégorie" required />
          <button type="submit">Ajouter</button>
        </form>
        <ul>
          <li v-for="(cat, i) in categoryStore.categories" :key="i">{{ cat }}</li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-container {
  max-width: 1000px;
  margin: auto;
  padding: 2rem;
  font-family: 'Segoe UI', sans-serif;
}

.intro {
  text-align: center;
  margin-bottom: 2.5rem;
}

.intro h1 {
  font-size: 2.5rem;
  color: #3e1205;
  margin-bottom: 0.5rem;
}

.intro p {
  font-size: 1.1rem;
  color: #555;
}

.lead-section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.card {
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 1.5rem;
  background-color: #f9fafb;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.05);
}

.card h2 {
  margin-top: 0;
  color: #3d2e06;
}

.button-row {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

button {
  background-color: #a78440;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-weight: bold;
}

button:hover {
  background-color: #1d4ed8;
}

.category-form {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
}

input {
  padding: 0.4rem 0.6rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  flex: 1;
}
</style>
