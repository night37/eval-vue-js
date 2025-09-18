<template>
    <div class="container mx-auto p-4 md:p-8 flex flex-col gap-3">
        <div class="card bg-base-100 shadow-xl rounded-box p-6">
            <h5 class="text-xl font-semibold mb-4">Tp-Databinding : User-profile Card with Text Interpolation & v-bind Composition</h5>
            <div class="flex flex-col justify-center items-center">
                <!-- v-bind de l'attribut src de l'image -->
                <div class="avatar online">
                    <div class="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                        <img :src="imageUser" :alt="nameUser" />
                    </div>
                </div>
                <!-- interpolation du nom -->
                <h3 class="text-2xl font-bold mt-4">{{ nameUser }}</h3>
                <!-- v-bind de l'attribut value d'un input -->
                <input type="text" :value="nameUser" class="input input-bordered w-full max-w-xs mt-4" />
                <div class="flex flex-row justify-center items-center gap-2 mt-4">
                    <!-- interpolation de l'age -->
                    <span class="text-lg">Âge : <span class="badge badge-lg badge-primary">{{ ageUser }} ans</span></span>
                </div>
                <div class="flex flex-row justify-center items-center mt-3">
                    <!-- interpolation fonction qui augmente l'age -->
                    <span class="text-lg">Âge + 10 :
                        <span class="badge badge-lg badge-secondary">{{ augmenterAge() }} ans</span>
                    </span>
                </div>
                <div class="mt-4">
                    <span class="text-lg">NB Fétiche :
                        <!-- interpolation de la fonction qui génère un nb random -->
                        <span class="badge badge-lg badge-accent">{{ nombreRandom() }}</span>
                    </span>
                </div>
            </div>
        </div>
        <Consignes :consignesExo="consignesExo" @consignes="toggleStep"/>
    </div>
</template>

<script setup lang='js'>
import { ref } from 'vue'
import  Consignes  from './Consignes.vue'

const nameUser = ref('Dr Mario');
const ageUser = ref(30);
const imageUser = 'https://s3.amazonaws.com/medium.cosplay.com/77883/2111288.jpg'
const consignesExo = ref({
    id: Math.random().toString(),
    globalObjective: 'Afficher dynamiquement les données du profil utilisateur DR Mario',
    stepGoals : [
        {description : 'Afficher le nom de l\'utilisateur avec template strings',
        isCompleted : false
        },
        {description : 'Afficher l\'âge de l\'utilisateur avec template strings', 
        isCompleted : false
        }
        ,
        {description : 'Afficher l\'image de l\'utilisateur avec v-bind', 
        isCompleted : false
        }
    ]
});

const augmenterAge = () => {
    // Avec les ref on peut accéder à leur value
    // Voyez ref comme une sorte de conteneur réactif de vue pour les variables
    return ageUser.value + 10;
}

const nombreRandom = () => {
    return Math.random();
    // return Math.floor(Math.random() * 100);
}

const toggleStep = (description) => {
    const findObjectif = consignesExo.value.stepGoals.find((goal => (goal.description == description)))
    if(findObjectif) {
        findObjectif.isCompleted =!findObjectif.isCompleted
    }
}
</script>

<style scoped lang="css">
/* Les styles sont gérés par DaisyUI et Tailwind, donc pas de CSS nécessaire ici. */
</style>
