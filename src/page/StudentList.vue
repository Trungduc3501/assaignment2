<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="mb-1">Quản lý sinh viên</h2>
        <p class="text-muted mb-0">Danh sách sinh viên</p>
      </div>
      <router-link to="/students/create" class="btn btn-primary">+ Thêm sinh viên</router-link>
    </div>

    <div v-if="loading" class="alert alert-info">Đang tải dữ liệu...</div>
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>

    <StudentTable :students="students" @detail="goToDetail" @edit="goToEdit" @delete="deleteStudent" />
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import StudentTable from '@/component/StudentTable.vue'

const API_URL = 'http://localhost:3000/students'
const students = ref([])
const loading = ref(false)
const errorMessage = ref('')
const router = useRouter()

const getStudents = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const { data } = await axios.get(API_URL)
    students.value = data
  } catch (error) {
    errorMessage.value = 'Không tải được danh sách. Hãy kiểm tra JSON Server.'
    console.log(error)
  } finally {
    loading.value = false
  }
}

const goToDetail = (id) => router.push(`/students/${id}`)
const goToEdit = (id) => router.push(`/students/${id}/edit`)

const deleteStudent = async (id) => {
  if (!confirm('Bạn có chắc chắn muốn xóa sinh viên này không?')) return
  try {
    await axios.delete(`${API_URL}/${id}`)
    await getStudents()
  } catch (error) {
    alert('Xóa sinh viên thất bại.')
    console.log(error)
  }
}

onMounted(() => {
  getStudents()
})
</script>
