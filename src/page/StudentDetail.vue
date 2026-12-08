<template>
  <div class="container py-4" style="max-width: 760px">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Chi tiết sinh viên</h2>
      <router-link to="/students" class="btn btn-secondary">Quay lại</router-link>
    </div>

    <div v-if="loading" class="alert alert-info">Đang tải dữ liệu...</div>
    <div v-else-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
    <div v-else-if="student" class="card shadow-sm">
      <div class="card-body text-center">
        <img :src="student.image" :alt="student.name" class="detail-image mb-3" />
        <h3>{{ student.name }}</h3>
        <hr />
        <p><strong>ID:</strong> {{ student.id }}</p>
        <p><strong>Họ tên:</strong> {{ student.name }}</p>
        <p><strong>Tuổi:</strong> {{ student.age }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <router-link :to="`/students/${student.id}/edit`" class="btn btn-warning">Chỉnh sửa</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const student = ref(null)
const loading = ref(false)
const errorMessage = ref('')
const id = route.params.id

const getStudent = async () => {
  loading.value = true
  try {
    const { data } = await axios.get(`http://localhost:3000/students/${id}`)
    student.value = data
  } catch (error) {
    errorMessage.value = 'Không tìm thấy sinh viên.'
    console.log(error)
  } finally {
    loading.value = false
  }
}

onMounted(() => getStudent())
</script>

<style scoped>
.detail-image {
  width: 130px;
  height: 130px;
  object-fit: cover;
  border-radius: 50%;
}
</style>
