<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBugStore } from '../stores/bugStore'
import { useAuthStore } from '../stores/authStore'
import type { Bug } from '../scripts/types'

const authStore = useAuthStore()
const bugStore = useBugStore()
const route = useRoute()

const isLead = computed(() => authStore.userRole === 'lead')
const confirmMessage = ref('')

// Récupérer le paramètre :id de l'URL
const id = computed(() => Number(route.params.id))

// computed : si le store change (résolution, fermeture, etc.), la vue se met à jour
const bug = computed(() => bugStore.getBugById(id.value))

// Priorité éditable, synchronisée avec le bogue courant
const editablePriority = ref<Bug['priority']>(bug.value?.priority ?? 'moyen')

function resolve() {
  bugStore.resolveBug(id.value)
  confirmMessage.value = 'Bogue marqué comme résolu.'
}

function updatePriority() {
  bugStore.updateBugPriority(id.value, editablePriority.value)
  confirmMessage.value = 'Priorité mise à jour.'
}

function closeBug() {
  bugStore.closeBug(id.value)
  if (bug.value?.status === 'closed') {
    confirmMessage.value = 'Le bogue a été fermé.'
  }
}
</script>

<template>
  <div v-if="bug">
    <h1>{{ bug.title }}</h1>
    <p><strong>Type :</strong> {{ bug.type }}</p>
    <p><strong>Plateforme :</strong> {{ bug.platform }}</p>
    <p><strong>Description :</strong> {{ bug.description }}</p>
    <p><strong>Priorité :</strong> {{ bug.priority }}</p>
    <p><strong>Statut :</strong> {{ bug.status }}</p>

    <label for="priority">Modifier la priorité :</label>
    <select id="priority" v-model="editablePriority" :disabled="bug.status === 'closed'">
      <option value="bas">Faible</option>
      <option value="moyen">Moyenne</option>
      <option value="haut">Élevée</option>
    </select>

    <button v-if="isLead && bug.status !== 'resolved'" @click="resolve">
      Marquer comme résolu
    </button>

    <button @click="updatePriority" :disabled="bug.status === 'closed'">Mettre à jour</button>

    <button @click="closeBug" :disabled="bug.status === 'closed'" style="margin-left: 1rem">
      Fermer le bogue
    </button>

    <p v-if="confirmMessage" :style="{ color: 'blue' }">{{ confirmMessage }}</p>
  </div>
  <div v-else>Bogue introuvable.</div>
</template>

<style scoped>
h1 {
  margin-bottom: 1rem;
}
button {
  margin-top: 1rem;
}
</style>
