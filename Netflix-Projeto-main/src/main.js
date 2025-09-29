import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          background: '#141414',
          surface: '#1E1E1E',
          primary: '#E50914',   // Vermelho Netflix
          secondary: '#FFFFFF',
        },
      },
    },
  },
})

createApp(App).use(router).use(vuetify).mount('#app')
