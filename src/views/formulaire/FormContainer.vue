<template>
    <div class="container flex justify-center card bg-gray-100  shadow-xl rounded-box p-6 h-full">
        <div class="title-container flex flex-col gap-2 items-center">
            <h1 class="text-3xl font-bold">Contactez-nous</h1>
            <p class="text-md">Vous avez une question ou une remarque ? Envoyez nous un message !</p>
        </div>
        <div class="content flex">
            <div class="w-1/2">
                <Form :formValues="formValues" @setFormValues="setFormValues"/>
            </div>
            <div class="w-1/2">
                <ContactDetails/>        
            </div>
        </div>
        
    </div>
</template>
<script setup lang="js">

    import ContactDetails from "./ContactDetails.vue";
    import Form from "./Form.vue";

    import {ref} from "vue"

    const formValues = ref( {
        name: {value : '', isValid: false},
        email: {value : '', isValid: false},  
        sujet: {value : '', isValid: false},
        message: {value : '', isValid: false}  
    })
    const setFormValues = (formValue) => {
        console.log(formValue);
    }

</script>