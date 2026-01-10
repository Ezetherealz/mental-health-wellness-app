<template>
  <div class="chat-container">
    <h1>AI Support Chat</h1>
    <div class="chat-box">
      <div v-for="(msg, index) in messages" :key="index" :class="msg.sender">
        <strong>{{ msg.sender === 'user' ? 'You' : 'AI' }}:</strong> {{ msg.text }}
      </div>
    </div>
    <form @submit.prevent="sendMessage">
      <input
        v-model="newMessage"
        type="text"
        placeholder="Type your message..."
        required
      />
      <button type="submit">Send</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const messages = ref([
  { sender: 'ai', text: 'Hi there! How can I support you today?' }
])
const newMessage = ref('')

function sendMessage() {
  if (!newMessage.value.trim()) return

  // Push user message
  messages.value.push({ sender: 'user', text: newMessage.value })

  // Simulate AI response
  setTimeout(() => {
    messages.value.push({
      sender: 'ai',
      text: generateResponse(newMessage.value)
    })
  }, 600)

  newMessage.value = ''
}

function generateResponse(input: string): string {
  // Simple mock logic
  if (input.toLowerCase().includes('sad')) {
    return "I'm here for you. It's okay to feel sad sometimes. Want to try a breathing exercise?"
  } else if (input.toLowerCase().includes('hello')) {
    return 'Hello! How are you feeling today?'
  } else {
    return "I'm listening. Tell me more."
  }
}
</script>

<style scoped>
.chat-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1rem;
}
.chat-box {
  border: 1px solid #ccc;
  padding: 1rem;
  height: 300px;
  overflow-y: auto;
  margin-bottom: 1rem;
  background: #f9f9f9;
}
.user {
  text-align: right;
  margin: 0.5rem 0;
}
.ai {
  text-align: left;
  margin: 0.5rem 0;
}
form {
  display: flex;
  gap: 0.5rem;
}
input {
  flex: 1;
  padding: 0.5rem;
}
button {
  padding: 0.5rem 1rem;
}
</style>