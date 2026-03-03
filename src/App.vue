<template>
    <main class="max-w-2xl mx-auto px-4">
        <nav class="font-medium text-center text-gray-500 border-b border-gray-200 mb-4">
            <ul class="flex flex-wrap -mb-0.5">
                <li v-for="tab in tabs" :key="tab.key">
                    <TabLink
                        :tab="tab"
                        :current-tab="currentTab"
                        @click="currentTab = tab.key"
                    ></TabLink>
                </li>
            </ul>
        </nav>
        <Transition mode="out-in">
            <component :is="currentTabComponent" />
        </Transition>
        <NotificationsList></NotificationsList>
    </main>
</template>

<script setup lang="ts">
import GeneralTab from './components/GeneralTab.vue';
import NotificationsTab from './components/NotificationsTab.vue';
import PrivacyTab from './components/PrivacyTab.vue';
import TabLink from './components/TabLink.vue';
import type { Tab, TabKey } from './types';
import { computed, ref } from 'vue';
import NotificationsList from './components/NotificationsList.vue';

const tabs: Tab[] = [
    {
        key: 'General',
        label: 'General',
        component: GeneralTab,
    },
    {
        key: 'Notifications',
        label: 'Notifications',
        component: NotificationsTab,
    },
    {
        key: 'Privacy',
        label: 'Privacy',
        component: PrivacyTab,
    },
];

const currentTabComponent = computed(
    () => tabs.find((tab) => tab.key === currentTab.value)?.component,
);

const currentTab = ref<TabKey>('General');
</script>

<style scoped>
.v-enter-active,
.v-leave-active {
    transition: opacity 0.5s ease;
}
.v-enter-from,
.v-leave-to {
    opacity: 0;
}
</style>
