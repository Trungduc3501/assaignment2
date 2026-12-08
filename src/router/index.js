import { createRouter, createWebHistory } from 'vue-router'
import StudentList from '@/page/StudentList.vue'
import StudentCreate from '@/page/StudentCreate.vue'
import StudentDetail from '@/page/StudentDetail.vue'
import StudentEdit from '@/page/StudentEdit.vue'

const routes = [
  { path: '/', redirect: '/students' },
  { path: '/students', name: 'students', component: StudentList },
  { path: '/students/create', name: 'student-create', component: StudentCreate },
  { path: '/students/:id', name: 'student-detail', component: StudentDetail },
  { path: '/students/:id/edit', name: 'student-edit', component: StudentEdit },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
