<template>
  <div class="container py-4" style="max-width: 760px">
    <div class="mb-4">
      <h2>Thêm sinh viên</h2>
      <p class="text-muted">Nhập thông tin sinh viên mới</p>
    </div>
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
    <StudentForm @save="createStudent" @cancel="goBack" />
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import StudentForm from '@/component/StudentForm.vue'

const API_URL = 'http://localhost:3000/students'
const router = useRouter()
const errorMessage = ref('')

const createStudent = async (student) => {
  try {
    await axios.post(API_URL, {
      id: Date.now().toString() + Math.floor(Math.random() * 1000),
      ...student,
    })
    router.push('/students')
  } catch (error) {
    errorMessage.value = 'Thêm sinh viên thất bại.'
    console.log(error)
  }
}

const goBack = () => router.push('/students')
</script>
