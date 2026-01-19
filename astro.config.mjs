// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: "https://hapa-labs.com",
    experimental: {
        fonts: [
            {
                name: "Patrick Hand",
                cssVariable: "--font-patrick-hand",
                provider: fontProviders.google(),
                weights: ["400", "700"],
            },
             {
                name: "Patrick Hand SC",
                cssVariable: "--font-patrick-hand-sc",
                provider: fontProviders.google(),
            }
        ]
    }
});
