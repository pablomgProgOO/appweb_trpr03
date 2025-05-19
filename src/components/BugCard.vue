<script setup lang="ts">
import type { Bug } from '../scripts/types'
const props = defineProps<{ bug: Bug }>()
</script>

<template>
  <div class="bug-card" :class="{ closed: bug.status === 'closed' }">
    <div class="bug-header">
      <h3>{{ bug.reporter }}</h3>
      <h3>{{ bug.type }}</h3>
      <span class="status" :class="bug.status">{{ bug.status }}</span>
    </div>

    <div class="bug-details">
      <p><strong>Type:</strong> {{ bug.type }}</p>
      <p><strong>Plateforme:</strong> {{ bug.platform }}</p>
      <p><strong>Priorité:</strong> {{ bug.priority }}</p>
    </div>
  </div>
</template>

<style scoped>
.bug-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #ccc;
  border-left: 5px solid #007bff;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  background-color: #f9f9f9;
  transition: background-color 0.2s ease;
}

.bug-card:hover {
  background-color: #eef1f5;
  cursor: pointer;
}

.bug-card.closed {
  opacity: 0.7;
  border-left-color: #6c757d;
}

.bug-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.status {
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: bold;
  text-transform: uppercase;
}

.status.open {
  background-color: #d1ecf1;
  color: #0c5460;
}

.status.resolved {
  background-color: #d4edda;
  color: #155724;
}

.status.closed {
  background-color: #f8d7da;
  color: #721c24;
}

.bug-details {
  display: flex;
  gap: 2rem;
  margin-top: 0.75rem;
  flex-wrap: wrap;
}
</style>
