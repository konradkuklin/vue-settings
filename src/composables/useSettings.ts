import { ref, watch } from 'vue';

interface SettingsMap {
    general: GeneralSettings;
    privacy: PrivacySettings;
    notifications: NotificationsSettings;
}

type SettingsKey = keyof SettingsMap;

interface GeneralSettings {
    username: string;
    email: string;
    about: string;
    gender: string;
    country: string;
}

interface NotificationsSettings {
    email: boolean;
    sms: boolean;
}

interface PrivacySettings {
    visibility: Visibility;
    searchEngingIndexing: boolean;
}

const init = <T extends SettingsKey>(key: T, defaults: SettingsMap[T]) => {
    const stored = localStorage.getItem(key);
    console.log('general');

    return stored !== null ? JSON.parse(stored) : defaults;
};

// const watcher =(key: string) => (value: )

const watcher =
    <T extends SettingsKey>(key: T) =>
    (value: SettingsMap[T]) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

const general = ref<GeneralSettings>(
    init('general', {
        about: 'k',
        country: 'USA',
        gender: 'male',
        email: '',
        username: '',
    }),
);

watch(general, watcher('general'), { deep: true });

const notifications = ref<NotificationsSettings>(
    init('notifications', { email: false, sms: false }),
);

watch(notifications, watcher('notifications'), { deep: true });

type Visibility = 'public' | 'private';

const privacy = ref<PrivacySettings>(
    init('privacy', {
        visibility: 'public',
        searchEngingIndexing: false,
    }),
);

watch(privacy, watcher('privacy'), { deep: true });

export function useSettings() {
    return { general, notifications, privacy };
}
