<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useProfileStore } from '../stores/profileStore'
import { useAuthStore } from '../stores/authStore'

const profileStore = useProfileStore()
const authStore = useAuthStore()
const isLead = computed(() => authStore.userRole === 'lead')

const name = computed(() => profileStore.name)
const email = computed(() => profileStore.email)
const onError = computed(() => profileStore.onError)

onMounted(async () => {
  try {
    await profileStore.getProfile()
    if (onError.value) {
      // Utilisation d'une boîte de dialogue au lieu de 'confirm'
      confirm("Une erreur s'est produite lors de la récupération du profil de l'utilisateur.")
    }
  } catch (error) {
    confirm("Erreur critique lors de l'accès au store.")
  }
})
const newPassword = ref('')
const newName = ref('')
const success = ref(false)
const error = ref('')

async function changePassword() {
  try {
    await authStore.updatePassword(newPassword.value)
    success.value = true
    error.value = ''
    newPassword.value = ''
  } catch (err: any) {
    success.value = false
    error.value = err.message
  }
}
async function changeName() {
  try {
    await authStore.updateName(newName.value)
    success.value = true
    error.value = ''
    newPassword.value = ''
  } catch (err: any) {
    success.value = false
    error.value = err.message
  }
}
</script>

<template class="home-container">
  <div>
    <h1>Profile</h1>
    <div>Nom: {{ name }}</div>
    <div>Courriel: {{ email }}</div>
  </div>
  <div>
    <h2>Changer mon mot de passe</h2>

    <form @submit.prevent="changePassword">
      <label class="form-label" for="newPassword">Nouveau mot de passe</label>
      <input class="form-control" id="newPassword" v-model="newPassword" type="password" required />
      <button type="submit">Changer</button>
    </form>
    <form v-if="isLead" @submit.prevent="changeName">
      <label for="newPassword" class="form-label">Nouveau Nom</label>
      <input class="form-control" id="newName" v-model="newName" type="text" required />
      <button type="submit">Changer</button>
    </form>
    <p v-if="success" style="color: green">Changement fait avec succès.</p>
    <p v-if="error" style="color: red">Erreur : {{ error }}</p>
  </div>
</template>

<style scoped>
.home-container {
  max-width: 1000px;
  margin: auto;
  padding: 2rem;
  font-family: 'Segoe UI', sans-serif;
}
</style>
