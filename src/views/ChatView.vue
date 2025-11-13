<template>
  <div
    class="min-h-screen flex items-center justify-center 
           bg-slate-100 dark:bg-[#0f172a]
           bg-gradient-to-br
           from-slate-200 to-slate-300
           dark:from-[#0f172a] dark:to-[#1e293b]">

    <div class="w-full max-w-3xl">

      <!-- Header -->
      <div class="glass rounded-3xl p-5 border border-black/10 dark:border-white/10 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
            V
          </div>
          <div>
            <h2 class="text-slate-800 dark:text-white text-xl font-semibold">Chatbot N8N</h2>
            <p class="text-slate-600 dark:text-gray-300 text-xs">ล็อกอินแล้ว</p>
          </div>
        </div>

        <button @click="logout"
                class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white">
          ออกจากระบบ
        </button>
      </div>

      <!-- Chat Window -->
      <div class="glass mt-4 rounded-3xl border border-black/10 dark:border-white/10 overflow-hidden">

        <div ref="chatBox" class="h-[60vh] overflow-y-auto p-5 space-y-4">

          <div v-for="(m, i) in messages" :key="i"
               :class="['flex items-start gap-3', m.role === 'user' ? 'justify-end' : '']">

            <!-- Assistant -->
            <div v-if="m.role==='assistant'"
                 class="h-8 w-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              V
            </div>

            <!-- User -->
            <div v-else
                 class="h-8 w-8 rounded-xl bg-gray-500 text-white flex items-center justify-center font-bold order-2">
              U
            </div>

            <!-- Bubble -->
            <div
              :class="[
                'max-w-[75%] px-4 py-3 rounded-2xl border',
                m.role==='assistant'
                  ? 'bg-white/60 text-slate-900 border-slate-200 dark:bg-white/10 dark:text-white dark:border-white/20'
                  : 'bg-blue-600 text-white border-blue-700'
              ]">
              {{ m.text }}
              <div class="text-xs opacity-50 mt-1">{{ m.time }}</div>
            </div>

          </div>
        </div>

        <!-- Input -->
        <form @submit.prevent="send"
              class="p-5 border-t border-black/10 dark:border-white/10 flex items-center gap-3">

          <input
            v-model="draft"
            placeholder="พิมพ์ข้อความ..."
            class="flex-1 px-4 py-3 rounded-xl
                   bg-white/60 border border-slate-300 text-slate-900
                   placeholder-slate-400 outline-none

                   dark:bg-white/10 dark:border-white/20 
                   dark:text-white dark:placeholder-gray-400"
          />

          <button class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-white">
            ส่ง
          </button>
        </form>

      </div>

      <p class="text-center text-slate-600 dark:text-gray-400 text-xs mt-4">
        Chatbot N8N • Demo
      </p>

    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/* -----------------------------
   State
----------------------------- */
const messages = ref([
  { role: 'assistant', text: 'สวัสดีครับ! ถามได้เลย 😊', time: now() }
])

const draft = ref('')
const chatBox = ref(null)

/* -----------------------------
   คำตอบแบบฉลาด
----------------------------- */
const canned = [
  { k: /สวัสดี|hello|hi/i, a: () => 'สวัสดีครับ! มีอะไรถามได้เลย 😄' },
  { k: /ช่วย|help/i, a: () => 'ลองถามว่า "เวลา", "วันที่", "ฟีเจอร์", "คืออะไร?" ได้เลยครับ' },
  { k: /เวลา|time/i, a: () => '⏰ ตอนนี้เวลา ' + new Date().toLocaleTimeString('th-TH') },
  { k: /วัน|date|วันที่|วันนี้/i, a: () => '📅 วันนี้คือ ' + new Date().toLocaleDateString('th-TH', { dateStyle: "full" }) },
  { 
    k: /ฟีเจอร์|features/i, 
    a: () => 
`✨ ฟีเจอร์ของ Chat Demo
• UI Glass + Dark Mode
• ระบบ Login ด้วย PIN
• ระบบตอบเร็วแบบเดโม่
• พร้อมเชื่อม API จริง (n8n)
• Bubble Chat แบบสวยงาม`
  }
]

/* -----------------------------
   ส่งข้อความ
----------------------------- */
const send = () => {
  if (!draft.value.trim()) return

  // push user message
  messages.value.push({ role: 'user', text: draft.value, time: now() })

  const q = draft.value
  draft.value = ''

  nextTick(scroll)

  // ตอบกลับ (ดีเลย์ 450 ms)
  setTimeout(() => {
    respond(q)
  }, 450)
}

/* -----------------------------
   ตอบข้อความ
----------------------------- */
function respond(q) {
  const found = canned.find(c => c.k.test(q))

  let ans = found
    ? found.a()
    : `โอเคครับ ผมได้รับข้อความแล้ว: "${q}"`

  ans += "\n\n(ตอบแบบ DEMO)"

  messages.value.push({
    role: 'assistant',
    text: ans,
    time: now()
  })

  nextTick(scroll)
}

/* -----------------------------
   Helper
----------------------------- */
function now() {
  return new Date().toLocaleTimeString('th-TH')
}

function scroll() {
  if (chatBox.value) {
    chatBox.value.scrollTop = chatBox.value.scrollHeight
  }
}

/* -----------------------------
   Logout
----------------------------- */
function logout() {
  localStorage.removeItem('loggedIn')
  router.push('/login')
}
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(16px);
}
.dark .glass {
  background: rgba(255, 255, 255, 0.05);
}
</style>
