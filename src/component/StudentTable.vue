<template>
  <div class="table-responsive">
    <table class="table table-bordered table-hover align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th><th>Ảnh</th><th>Họ tên</th><th>Tuổi</th><th>Email</th>
          <th style="min-width: 210px">Chức năng</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="student in students" :key="student.id">
          <td>{{ student.id }}</td>
          <td><img :src="student.image" :alt="student.name" class="student-image" /></td>
          <td>{{ student.name }}</td>
          <td>{{ student.age }}</td>
          <td>{{ student.email }}</td>
          <td>
            <button class="btn btn-info btn-sm me-1" @click="$emit('detail', student.id)">Chi tiết</button>
            <button class="btn btn-warning btn-sm me-1" @click="$emit('edit', student.id)">Sửa</button>
            <button class="btn btn-danger btn-sm" @click="$emit('delete', student.id)">Xóa</button>
          </td>
        </tr>
        <tr v-if="students.length === 0">
          <td colspan="6" class="text-center">Chưa có sinh viên nào.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  students: {
    type: Array,
    default: () => [],
  },
})
defineEmits(['detail', 'edit', 'delete'])
</script>

<style scoped>
.student-image {
  width: 55px;
  height: 55px;
  object-fit: cover;
  border-radius: 50%;
}
</style>
