<template>
    <div class="container flex justify-center card bg-base-100 shadow-xl rounded-box flex items-center flex-col gap-4 p-6 mt-10">
        <h2 class="text-2xl font-bold">Formulaire de contact</h2>
        <form @submit.prevent="submitForm" class="flex flex-col gap-2 mt-4 w-full  items-center max-w-md">
        <div>
            <label class="text-md" for="name">Votre nom</label>
            <input id="name" type="text" v-model="localForm.name" placeholder="Nom" class="input input-bordered w-full max-w-xs "/>
        </div>
        <div>
            <label class="text-md" for="email">Votre email</label>
            <input id="email" type="email" v-model="localForm.email" placeholder="email@exemple.com" class="input input-bordered w-full max-w-xs" />
        </div>
        <div>
            <label class="text-md" for="sujet">Votre sujet</label>
            <input id="sujet" type="text" v-model="localForm.sujet" placeholder="Sujet de votre message" class="input input-bordered w-full max-w-xs" />
        </div>
        <div>
            <label class="text-md" for="message">Votre message</label>
            <textarea id="message" placeholder="Tapez votre message ici" v-model="localForm.message" class="textarea textarea-bordered w-full max-w-xs"></textarea>
        </div>
            <button class="btn btn-primary mt-4" :disabled="disabled">Envoyer</button>
        </form>
    </div>
</template>
<script setup lang="js">

import {defineEmits, ref, watch} from "vue"

const props = defineProps({
   formValues: {
        name: {
             type: String,
             required: true,
             validator: (value) => {
                const regex = /^[a-zA-Z\s'-]+$/;
                return regex.test(value);
             }
         },
         email: {
             type: String,
             required: true,
             validator: (value) => {
                 const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                 return regex.test(value);
             }
         },
         sujet: {
             type: String,
             required: true,
             validator: (value) => {
                    return value.trim().length >= 8
             }
         },
         message: {
             type: String,
             required: true,
            validator: (value) => {
                return value.trim().length >= 20
            }
         }
   }
})
const localForm = ref({
    name: props.formValues.name?.value ,
    email: props.formValues.email?.value,
    sujet: props.formValues.sujet?.value ,
    message: props.formValues.message?.value
});


const emit = defineEmits(['setFormValues']);

watch(localForm, (newValue) => {
    console.log("je watch le form", newValue);
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const form = {
        name: { value: newValue.name, isValid: nameRegex.test(newValue.name) },
        email: { value: newValue.email, isValid: emailRegex.test(newValue.email) },
        sujet: { value: newValue.sujet, isValid: newValue.sujet.trim().length > 8 },
        message: { value: newValue.message, isValid: newValue.message.trim().length > 20 }

    };
    const isFormValid = form.name.isValid && form.email.isValid && form.sujet.isValid && form.message.isValid;
    disabled.value = !isFormValid;
},{deep: true});

const disabled = ref(true);

const submitForm = () => {
    emit('setFormValues', localForm.value);
}

</script>