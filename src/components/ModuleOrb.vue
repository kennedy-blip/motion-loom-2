<script setup>
import {ref} from 'vue';const emit=defineEmits(['open']),open=ref(false)
const items=[['stage','✳'],['curves','∿'],['morph','⌁'],['audio','♫'],['export','↗']]
</script>
<template><div class="orb-dock"><div v-if="open" class="orb-items"><button v-for="item in items" :key="item[0]" @click="emit('open',item[0]);open=false">{{item[1]}} <span>{{item[0]}}</span></button></div><button class="orb" @click="open=!open" :aria-expanded="open">✳</button></div></template>