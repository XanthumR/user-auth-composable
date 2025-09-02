<script setup lang="ts">
import { useAuth } from "@/composables/useAuth";
import { ref } from "vue";

const { user, login, logout, loadUser, isAuthenticated } = useAuth();

const username = ref("");
const password = ref("");

loadUser(); // sayfa yenilenince user’ı yükle

async function handleLogin() {
  try {
    await login(username.value, password.value);
  } catch (err: any) {
    alert("❌ " + err.message);
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
    <div class="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold text-gray-800 text-center mb-6">
        {{ isAuthenticated ? "Welcome" : "Login" }}
      </h1>

      <!-- Login Form -->
      <div v-if="!isAuthenticated" class="space-y-4">
        <input
          v-model="username"
          placeholder="Username"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          @click="handleLogin"
          class="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>

      <!-- Welcome Screen -->
      <div v-else class="text-center space-y-4">
        <p class="text-lg text-gray-700">
          👋 Merhaba, <span class="font-semibold">{{ user?.username }}</span>
        </p>
        <button
          @click="logout"
          class="w-full py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  </div>
</template>
