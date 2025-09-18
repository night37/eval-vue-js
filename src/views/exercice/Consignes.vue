<template>
    <div class="card bg-base-100 shadow-xl rounded-box p-6">
        <div>
            <h2 class="text-xl">  Objectif Global</h2>
            <p class="font-semibold">{{ consignesExo.globalObjective }}</p>
            <div v-if="consignesExo.stepGoals">
                <ul v-for="(stepGoal, index) in consignesExo.stepGoals" :key="index" class="card bg-base-100 shadow-xl rounded-box p-6">
                    <li v-on:click="toggleStep(stepGoal.description)" class="flex gap-3"> 
                        <input type="checkbox" :checked="stepGoal.isCompleted" class="checkbox checkbox-primary" />
                        {{ stepGoal.description }}
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>
<script setup lang="js">
import {defineEmits} from "vue"

 defineProps({
    consignesExo:{
        id: {
            type: Number,
            required: true
        },
        globalObjective: {
            type: String,
            required: true
        },
        stepGoals : [
            {
                description: {
                    type:String,
                    required: true
                },
                isCompleted: {
                    type: Boolean,
                    required: true
                }
            }
        ]
    }
})

const emit = defineEmits({
    id: {
        type: Number,
        required: true
    }
})


const toggleStep = (description) => {
    emit("consignes", description )
}

</script>