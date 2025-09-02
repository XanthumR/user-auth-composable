// composables/useAuth.ts
import { ref, computed } from "vue";

interface User {
  id: number;
  username: string;
  token: string;
}

const user = ref<User | null>(null);

export function useAuth() {
  // fake login
  async function login(username: string, password: string) {
    // basit kontrol (gerçek API yerine)
    if (username === "admin" && password === "1234") {
      user.value = {
        id: 1,
        username: "admin",
        token: "fake-jwt-token-123",
      };
      localStorage.setItem("authUser", JSON.stringify(user.value));
    } else {
      throw new Error("Geçersiz kullanıcı adı veya şifre");
    }
  }

  // logout
  function logout() {
    user.value = null;
    localStorage.removeItem("authUser");
  }

  // localStorage’dan yükleme
  function loadUser() {
    const saved = localStorage.getItem("authUser");
    if (saved) {
      user.value = JSON.parse(saved);
    }
  }

  return {
    user,
    login,
    logout,
    loadUser,
    isAuthenticated: computed(() => !!user.value),
  };
}
