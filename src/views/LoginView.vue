<template>
  <div class="min-h-screen flex items-center justify-center bg-[#0f172a] bg-gradient-to-br from-[#0f172a] to-[#1e293b]">

    <div class="glass rounded-3xl w-full max-w-md p-8 border border-white/10 shadow-xl">
      <div class="flex items-center gap-3 mb-6">
        <div class="h-12 w-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">V</div>

        <div>
          <h1 class="text-2xl font-bold text-white">Chatbot N8N</h1>
          <p class="text-sm text-gray-300">ป้อน PIN 6 หลักเพื่อเข้าใช้งาน</p>
        </div>
      </div>

      <form @submit.prevent="login" class="space-y-4">
        <div>
          <label class="text-gray-200 text-sm">PIN 6 หลัก</label>
          <input
            v-model="pin"
            maxlength="6"
            type="password"
            inputmode="numeric"
            class="w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="••••••"
          />
          <p v-if="error" class="text-red-400 text-sm mt-1">{{ error }}</p>
        </div>
            <label class="text-gray-200 text-sm">* ต้องเป็นตัวเลข 6 หลัก</label>
        <button
          :disabled="pin.length !== 6"
          class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40"
        >
          เข้าสู่ระบบ
        </button>
         <p class="text-center text-gray-400 text-xs mt-4">
        Demo Login ด้วย PIN 6 หลัก (ค่าเริ่มต้น: 123456)
      </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const pin = ref('')
const error = ref('')

function login() {
  if (pin.value === '123456') {
    localStorage.setItem('loggedIn', 'yes')
    router.push('/chat')
  } else {
    error.value = 'PIN ไม่ถูกต้อง'
  }
}
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(16px);
}
</style>
