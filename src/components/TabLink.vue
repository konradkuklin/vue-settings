<template>
    <button
        :class="{
            'p-4 border-b-2': true,
            'border-transparent': !isActinve,
            'border-b-blue-600 text-blue-600': isActinve,
        }"
        @click="$emit('click')"
    >
        {{ tab.label }}
    </button>
</template>

<script setup lang="ts">
import type { Tab } from '@/types';
import { computed } from 'vue';

const isActinve = computed(() => {
    return props.currentTab === props.tab.key;
});

const props = defineProps<{
    currentTab: string;
    tab: Tab;
}>();

defineEmits<{
    click: [];
}>();
</script>
