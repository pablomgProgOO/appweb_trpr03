<script setup lang="ts">
import { computed, ref } from 'vue'
import { useBugStore } from '../stores/bugStore'
import type { Bug } from '../scripts/types'
import { useCategoryStore } from '../stores/categoryStore'
import { useAuthStore } from '../stores/authStore'
import { useProfileStore } from '../stores/profileStore'

const categoryStore = useCategoryStore()
const authStore = useAuthStore()
const profile = useProfileStore()
const bugStore = useBugStore()
const blockedBug = computed(() => bugStore.isBugCreationBlocked)
const name = computed(() => profile.name)
const confirmMessage = ref('')
function onImageError(event: Event) {
  const target = event.target as HTMLImageElement
  target.src = ''
}

const bug = ref<Omit<Bug, 'id' | 'createdAt' | 'status'>>({
  title: '',
  user_id: authStore.getUserId,
  type: '',
  platform: '',
  description: '',
  priority: 'moyen',
  isBlocking: false,
  visibility: 'public',
  reporter: name.value,
  screenshotUrl: ''
})

async function submitBug() {
  try {
    await bugStore.addBug({ ...bug.value }, authStore.token)
    confirmMessage.value = 'Bogue publié'
    bug.value = {
      title: '',
      user_id: authStore.getUserId,
      type: '',
      platform: '',
      description: '',
      priority: 'moyen',
      isBlocking: false,
      visibility: 'public',
      reporter: name.value,
      screenshotUrl: ''
    }
  } catch (err: any) {
    confirmMessage.value = err.message || 'Erreur lors de la création du bogue.'
  }
}
</script>

<template>
  <div v-if="blockedBug" class="blocked-banner">Alerte: les formulaires de bogues sont bloqués</div>
  <form v-else @submit.prevent="submitBug">
    <h2>Faire un bogue</h2>

    <label>Titre</label>
    <input v-model="bug.title" required />

    <label>Type</label>
    <select v-model="bug.type" required>
      <option disabled value="">Choisissez un type</option>
      <option v-for="cat in categoryStore.categories" :key="cat">{{ cat }}</option>
    </select>

    <label>Plateforme</label>
    <select v-model="bug.platform" required>
      <option disabled value="">Choose a platform</option>
      <option>PC</option>
      <option>PS5</option>
      <option>Xbox</option>
    </select>

    <label>Priorité</label>
    <select v-model="bug.priority" required>
      <option disabled value="">Choose priority</option>
      <option value="bas">bas</option>
      <option value="moyen">moyen</option>
      <option value="haut">haut</option>
    </select>

    <label>Description</label>
    <textarea v-model="bug.description" required></textarea>

    <label>Screenshot URL (optionel à faire)</label>
    <input v-model="bug.screenshotUrl" type="url" />

    <div v-if="bug.screenshotUrl" class="screenshot-preview">
      <p>Prevue:</p>
      <img :src="bug.screenshotUrl" alt="Bug screenshot" @error="onImageError" />
    </div>

    <label>Visible</label>
    <select v-model="bug.visibility" required>
      <option value="public">Public</option>
      <option value="private">Private</option>
    </select>

    <label>
      <input type="checkbox" v-model="bug.isBlocking" />
      Marquer comme Bloqueur
    </label>

    <button type="submit">Envoyer bogue</button>
    <p v-if="confirmMessage" style="color: green">{{ confirmMessage }}</p>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 500px;
}
.blocked-banner {
  background-color: #7d0303;
  color: rgb(227, 212, 47);
  text-align: center;
  padding: 2rem;
  font-weight: bold;
}
</style>
