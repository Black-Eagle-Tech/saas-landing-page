import { createApp } from 'vue'

import App from './App.vue'

import './styles/global.css'

window.history.scrollRestoration = 'manual'

const app = createApp(App)

app.mount('#app')

requestAnimationFrame(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant',
  })
})