<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBugStore } from '../stores/bugStore'
import { useAuthStore } from '../stores/authStore'

const authStore = useAuthStore()
const bugStore = useBugStore()
const route = useRoute()
const isLead = computed(() => authStore.userRole === 'lead')
const confirmMessage = ref('')

// Récupérer le paramètre :id de l'URL
const id = Number(route.params.id)

// Récupérer le bogue via son id
const bug = bugStore.getBugById(id)

// Valeur modifiable de la priorité (liée au champ select)
const editablePriority = ref(bug?.priority || 'moyen')

// Marquer comme résolu
function resolve() {
  bugStore.resolveBug(id)
}

// Mettre à jour la priorité localement
function updatePriority() {
  if (bug) {
    bug.priority = editablePriority.value
    confirmMessage.value = 'Priorité mise à jour.'
  }
}

function closeBug() {
  if (bug && bug.status !== 'closed') {
    bug.status = 'closed'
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

    <p>style="color: blue">{{ confirmMessage }}</p>
  </div>
  <div v-else>Bogue</div>
</template>

<style scoped>
h1 {
  margin-bottom: 1rem;
}
button {
  margin-top: 1rem;
}
</style>
