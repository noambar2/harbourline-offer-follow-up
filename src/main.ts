import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { vFloatScroll } from './floatScroll'

createApp(App).use(router).directive('float-scroll', vFloatScroll).mount('#app')
