import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Font Awesome
import '@fortawesome/fontawesome-free/css/all.min.css'

// Tailwind CSS
import './assets/main.css'

// AOS
import 'aos/dist/aos.css'
import AOS from 'aos'

// Buat instance Vue
const app = createApp(App)

app.use(router)
app.mount('#app')

// Inisialisasi AOS setelah mount
AOS.init({
  duration: 1000,
  once: true,
})
