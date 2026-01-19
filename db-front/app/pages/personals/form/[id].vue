<template>
  <div>
    <h1>Edit {{ id }}</h1>

    <UForm class="space-y-4" @submit="doUpdate">
      

      <UFormField label="ชื่อ-นามสกุล" name="name">
        <UInput v-model="state.name" placeholder="ระบุชื่อ-นามสกุล" />
      </UFormField>

      <UFormField label="อีเมล" name="email">
        <UInput v-model="state.email" placeholder="example@email.com" />
      </UFormField>

      <UFormField label="เบอร์โทรศัพท์" name="phone">
        <UInput v-model="state.phone" placeholder="08xxxxxxxx" />
      </UFormField>

      <div class="flex gap-2">
        <UButton type="submit" color="secondary">บันทึก</UButton>
        <UButton color="gray" variant="ghost" @click="$router.back()">ยกเลิก</UButton>
      </div>
    </UForm>
  </div>
</template>

<script setup>
const route = useRoute()
const id = route.params.id
const config = useRuntimeConfig()
const url = config.public.apiURL // ใช้ตัวแปรจาก config เพื่อความถูกต้อง

// ปรับ State ให้ตรงกับ Database
let state = reactive({
  personal_id: null,
  name: null,
  email: null,
  phone: null
})

// โหลดข้อมูลเดิมมาแสดง
$fetch(`http://localhost:3002/personals/${id}`)
  .then(result => {
    if (result.success) {
      // หมายเหตุ: เช็คว่า API ส่งมาเป็น Array [0] หรือ Object {}
      // ถ้าดูจากโค้ดเก่าคุณใช้ [0] ผมจึงคงไว้ตามเดิมครับ
      const data = Array.isArray(result.data) ? result.data[0] : result.data

      state.personal_id = data.personal_id
      state.name = data.name
      state.email = data.email
      state.phone = data.phone
    }
  })
  .catch(error => {
    console.log(error)
  })

// ฟังก์ชันบันทึกการแก้ไข
async function doUpdate() {
  // ส่งข้อมูล state ชุดใหม่ไปอัปเดต
  await $fetch(`http://localhost:3002/personals/${id}`, {
    method: 'PUT',
    body: state
  })
    .then(result => {
      if (result.success) {
        // บันทึกเสร็จ กลับไปหน้ารายการ
        navigateTo('/personals')
      }
    })
    .catch(error => {
      console.log(error)
    })
}
</script>