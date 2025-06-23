declare module 'nuxt/schema' {
    interface RuntimeConfig {
        public: {
            cmsPassword: string;
            cmsKey: string;
            cmsValue: string;
            apiUrl: string;
        }
    }
}

export {}
