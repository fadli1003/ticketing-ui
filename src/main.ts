import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { plugin, defaultConfig } from '@formkit/vue'
// import '@formkit/themes/genesis'
import config from './formkit.config'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia())

app.use(plugin, defaultConfig(config))

app.use(router)

app.mount('#app')
