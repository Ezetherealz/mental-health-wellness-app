import { createApp } from 'vue'
import App from './App.vue'
import { getAiMessage } from './services/aiService' // Ensure path is correct

const app = createApp(App)
app.mount('#app')

import { getAiMessage } from './services/aiService';

// This will run as soon as the app loads
getAiMessage("I feel tired and stressed").then(console.log);