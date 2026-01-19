<template>
  <div>
    <UForm class="space-y-4" @submit="doSubmit">
      <UFormField label="title" name="title">
        <UInput v-model="state.title" />
      </UFormField>

      <UFormField label="detail" name="detail">
        <UTextarea v-model="state.detail" />
      </UFormField>

      <UButton type="submit" color="secondary">บันทึก</UButton>
    </UForm>
  </div>
</template>

<script setup>
let url = useRuntimeConfig().public.apiURL

const state = reactive({
  title: '',
  detail: ''
})

async function doSubmit() {
  await $fetch(`${url}/news`, {
    method: 'POST',
    body: state
  })
    .then(result => {
      if (result.success) {
        navigateTo('/news')
      }
    })
    .catch(error => {
      console.log(error)
    })
}

</script>