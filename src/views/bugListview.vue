<script setup lang="ts">
import { useBugStore } from '../stores/bugStore'
import BugView from './bugView.vue'
import BugCard from './../components/BugCard.vue'
const bugStore = useBugStore()
</script>
<template>
  <div class="bug-list-view">
    <h1>Liste de bogues</h1>
    <div v-if="bugStore.bugs.length === 0"><p>Aucun bogue.</p></div>
    <div v-else>
      <RouterLink
        v-for="(bug, index) in bugStore.bugs"
        :key="index"
        :to="{ name: 'BugView', params: { id: bug.id } }"
        style="text-decoration: none; color: inherit"
      >
        <BugCard :bug="bug" />
      </RouterLink>
    </div>
  </div>
</template>
