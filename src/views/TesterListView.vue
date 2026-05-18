<script setup lang="ts">
import { ref } from 'vue'
import { useTesterStore } from '../stores/testerStore'
import axios from 'axios'

const testerStore = useTesterStore()
const email = ref('')
const name = ref('')
const password = ref('')
const message = ref('')
const error = ref('')
async function registerTester() {
  try {
    await testerStore.addTester(name.value, email.value, password.value)
    message.value = 'Testeur ajouté avec succès.'
    error.value = ''
    email.value = ''
    password.value = ''
    name.value = ''
  } catch (err: any) {
    message.value = ''
    error.value =
      err?.response?.data || err?.message || "Erreur lors de l'ajout du testeur."
  }
}
</script>

<template>
  <h1>Gestion des testeurs</h1>

  <div class="tester-list">
    <form @submit.prevent="registerTester">
      <label class="form-label">Email</label>
      <input class="form-control" v-model="email" type="email" required />

      <label class="form-label">Nom</label>
      <input class="form-control" v-model="name" type="text" required />

      <label class="form-label">Mot de passe</label>
      <input class="form-control" v-model="password" type="password" required />

      <button type="submit">Créer le compte testeur</button>
    </form>

    <p v-if="message" style="color: green">{{ message }}</p>
    <p v-if="error" style="color: red">Erreur : {{ error }}</p>

    <ul v-if="testerStore.testers.length > 0">
      <li v-for="tester in testerStore.testers" :key="tester.id">
        <h5>{{ tester.name }}</h5>
        <p><strong>Courriel :</strong> {{ tester.email }}</p>
        <button class="remove-btn" @click="testerStore.removeTester(tester.id)">Supprimer</button>
      </li>
    </ul>
    <p v-else>Aucun testeur pour l'instant.</p>
  </div>
</template>
<style scoped>
.tester-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.tester-card {
  background-color: #f4f4f4;
  border: 1px solid #050000;
  border-radius: 12px;
  padding: 1rem;
  width: 250px;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.1);
}

.tester-card h5 {
  margin-top: 0;
  color: #1e3a8a;
}

.tester-card p {
  margin-bottom: 1rem;
  font-size: 0.95rem;
  border: 2px solid black;
}

.remove-btn {
  background-color: #d32f2f;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-weight: bold;
}

.remove-btn:hover {
  background-color: #b71c1c;
}
</style>
