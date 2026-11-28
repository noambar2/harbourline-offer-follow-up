import { createRouter, createWebHashHistory } from 'vue-router'
import FollowUpView from '@/views/FollowUpView.vue'
import TaskView from '@/views/TaskView.vue'
import DialerView from '@/views/DialerView.vue'

// Hash history so deep links work on GitHub Pages without a 404 fallback.
export default createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'followUp', component: FollowUpView },
    { path: '/task/:id', name: 'task', component: TaskView },
    { path: '/dialer', name: 'dialer', component: DialerView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
