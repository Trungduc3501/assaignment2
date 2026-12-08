<template>
  <form @submit.prevent="submitForm" class="card shadow-sm">
    <div class="card-body">
      <div class="mb-3">
        <label for="name" class="form-label">Họ và tên</label>
        <input id="name" v-model.trim="form.name" type="text" class="form-control"
          placeholder="Nhập họ và tên" required />
      </div>

      <div class="mb-3">
        <label for="age" class="form-label">Tuổi</label>
        <input id="age" v-model.number="form.age" type="number" min="1" step="1"
          class="form-control" placeholder="Nhập tuổi" required />
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input id="email" v-model.trim="form.email" type="email" class="form-control"
          placeholder="example@gmail.com" required />
      </div>

      <div class="mb-3">
        <label for="image" class="form-label">Link ảnh</label>
        <input id="image" v-model.trim="form.image" type="url" class="form-control"
          placeholder="https://example.com/avatar.jpg" required />
      </div>

      <div v-if="form.image" class="mb-3">
        <p class="form-label">Xem trước ảnh</p>
        <img :src="form.image" alt="Ảnh sinh viên" class="preview-image" />
      </div>

      <p v-if="errorMessage" class="text-danger">{{ errorMessage }}</p>
      <button type="submit" class="btn btn-primary me-2">
        {{ isEdit ? 'Cập nhật' : 'Thêm sinh viên' }}
      </button>
      <button type="button" class="btn btn-secondary" @click="$emit('cancel')">Hủy</button>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  student: {
    type: Object,
    default: () => ({ name: '', age: '', email: '', image: '' }),
  },
  isEdit: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['save', 'cancel'])
const errorMessage = ref('')
const form = reactive({ name: '', age: '', email: '', image: '' })

watch(
  () => props.student,
  (newStudent) => {
    form.name = newStudent?.name || ''
    form.age = newStudent?.age ?? ''
    form.email = newStudent?.email || ''
    form.image = newStudent?.image || ''
  },
  { immediate: true, deep: true },
)

const submitForm = () => {
  errorMessage.value = ''

  if (!form.name || typeof form.name !== 'string') {
    errorMessage.value = 'Vui lòng nhập tên sinh viên hợp lệ.'
    return
  }
  if (!Number.isInteger(form.age) || form.age < 1) {
    errorMessage.value = 'Tuổi phải là số nguyên lớn hơn 0.'
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.email)) {
    errorMessage.value = 'Email không đúng định dạng.'
    return
  }

  try {
    const imageUrl = new URL(form.image)
    if (imageUrl.protocol !== 'http:' && imageUrl.protocol !== 'https:') {
      errorMessage.value = 'Ảnh phải là đường link http hoặc https.'
      return
    }
  } catch {
    errorMessage.value = 'Link ảnh không hợp lệ.'
    return
  }

  emit('save', {
    name: form.name,
    age: form.age,
    email: form.email,
    image: form.image,
  })
}
</script>

<style scoped>
.preview-image {
  width: 110px;
  height: 110px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}
</style>
