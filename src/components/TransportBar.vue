<script setup>
defineProps({playing:Boolean,frame:Number,timecode:String})
const emit=defineEmits(['toggle','seek','expand'])
</script>
<template><footer class="transport"><button class="play-button" @click="emit('toggle')">{{playing?'Ⅱ':'▶'}}</button><span class="timecode">{{timecode}}</span><input class="scrubber" type="range" min="0" max="89" :value="frame" @input="emit('seek',Number($event.target.value))"><button class="loop-button" title="Loop enabled">↻</button><button class="expand-button" @click="emit('expand')">⌃ TIMELINE</button></footer></template>