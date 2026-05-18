<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const isLead = computed(() => authStore.userRole === 'lead')
const isLoggedIn = computed(() => authStore.isLoggedIn)

function logout() {
  authStore.logout()
  router.push({
    name: 'Login'
  })
}
</script>

<template>
  <nav class="navbar navbar-expand-md navbar-dark bg-dark">
    <div class="container-fluid">
      <div class="navbar-nav mr-auto">
         <RouterLink
          class="nav-link"
          :class="{ active: $route.name == 'Home' }"
          :to="{ name: 'Home' }"
        >
          Accueil
        </RouterLink>
        <RouterLink
          class="nav-link"
          :class="{ active: $route.name == 'About' }"
          :to="{ name: 'About' }"
        >
          À propos
        </RouterLink>
        <RouterLink
          class="nav-link"
          :class="{ active: $route.name == 'TesterList' }"
          v-if="isLoggedIn && isLead"
          :to="{ name: 'TesterList' }"
        >
          Testeurs
        </RouterLink>
        <RouterLink
          class="nav-link"
          :class="{ active: $route.name == 'addBug' }"
          v-if="isLoggedIn && isLead == false"
          :to="{ name: 'addBug' }"
        >
          Ajouter bogue
        </RouterLink>
        <RouterLink
          class="nav-link"
          :class="{ active: $route.name == 'bugList' }"
          v-if="isLoggedIn"
          :to="{ name: 'bugList' }"
        >
          Liste
        </RouterLink>
         <RouterLink
          class="nav-link"
          :class="{ active: $route.name == 'Profile' }"
          v-if="isLoggedIn"
          :to="{ name: 'Profile' }"
        >
          Profile
        </RouterLink>
      </div>
      <div class="d-flex">
        <div class="navbar-nav ml-auto">
          <a class="nav-link" @click="logout" v-if="isLoggedIn" href="#"> Se déconnecter </a>
          <RouterLink
            v-else
            class="nav-link"
            :class="{ active: $route.name == 'Login' }"
            :to="{ name: 'Login' }"
          >
            Connexion
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>
