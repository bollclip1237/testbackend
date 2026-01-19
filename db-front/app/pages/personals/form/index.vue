<template>
  <div>
    <h1 class="text-xl font-bold mb-4">เพิ่มข้อมูลบุคลากรใหม่</h1>

    <UForm class="space-y-4" @submit="doSubmit">
      
      <UFormField label="รหัส (ID)" name="personal_id" required>
        <UInput v-model="state.personal_id" placeholder="ระบุรหัสประจำตัว" />
      </UFormField>

      <UFormField label="ชื่อ-นามสกุล" name="name" required>
        <UInput v-model="state.name" placeholder="ระบุชื่อ-นามสกุล" />
      </UFormField>

      <UFormField label="อีเมล" name="email">
        <UInput v-model="state.email" type="email" placeholder="example@email.com" />
      </UFormField>

      <UFormField label="เบอร์โทรศัพท์" name="phone">
        <UInput v-model="state.phone" placeholder="08xxxxxxxx" />
      </UFormField>

      <div class="flex gap-2 pt-4">
        <UButton type="submit" color="secondary">บันทึก</UButton>
        <UButton type="button" color="gray" variant="ghost" @click="$router.back()">ยกเลิก</UButton>
      </div>
    </UForm>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()
const url = config.public.apiURL

// กำหนดตัวแปรรับค่าให้ตรงกับ Database
const state = reactive({
  personal_id: '',
  name: '',
  email: '',
  phone: ''
})

async function doSubmit() {
  // ตรวจสอบเบื้องต้นว่ากรอก ID หรือไม่ (Optional)
  if(!state.personal_id || !state.name) {
    alert('กรุณากรอกรหัสและชื่อ')
    return
  }

  // ส่งข้อมูลไปยัง API
  await $fetch(`http://localhost:3002/personals/`, {
    method: 'POST',
    body: state
  })
    .then(result => {
      if (result.success) {
        // บันทึกสำเร็จ ให้เด้งกลับไปหน้า List
        navigateTo('/personals')
      } else {
        // กรณี API แจ้ง error (เช่น ID ซ้ำ)
        alert('บันทึกไม่สำเร็จ: ' + (result.message || 'เกิดข้อผิดพลาด'))
      }
    })
    .catch(error => {
      console.log(error)
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ')
    })
}
</script>