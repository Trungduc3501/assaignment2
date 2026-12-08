<template>
  <div class="container py-4" style="max-width: 760px">
    <div class="mb-4">
      <h2>Chỉnh sửa sinh viên</h2>
      <p class="text-muted">Cập nhật thông tin sinh viên</p>
    </div>
    <div v-if="loading" class="alert alert-info">Đang tải dữ liệu...</div>
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
    <StudentForm v-if="student" :student="student" :is-edit="true"
      @save="updateStudent" @cancel="goBack" />
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StudentForm from '@/component/StudentForm.vue'

const route = useRoute()
const router = useRouter()
const student = ref(null)
const loading = ref(false)
const errorMessage = ref('')

const getStudent = async () => {
  loading.value = true
  try {
    const { data } = await axios.get(`http://localhost:3000/students/${route.params.id}`)
    student.value = data
  } catch (error) {
    errorMessage.value = 'Không tìm thấy sinh viên.'
    console.log(error)
  } finally {
    loading.value = false
  }
}

const updateStudent = async (studentData) => {
  try {
    await axios.put(`http://localhost:3000/students/${route.params.id}`, {
      id: student.value.id,
      ...studentData,
    })
    router.push('/students')
  } catch (error) {
    errorMessage.value = 'Cập nhật sinh viên thất bại.'
    console.log(error)
  }
}

const goBack = () => router.push('/students')
onMounted(() => getStudent())
</script>
