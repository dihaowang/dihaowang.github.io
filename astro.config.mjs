// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

import { template } from "./src/settings";

import sitemap from "@astrojs/sitemap";
import { copyFile } from "node:fs/promises";

const redirects = new Set(["/engagement", "/research"]);

// https://astro.build/config
export default defineConfig({
    integrations: [
        react(),
        sitemap({
            filter: (page) => !redirects.has(new URL(page).pathname.replace(/\/$/, "")),
        }),
        {
            name: "canonical-sitemap-url",
            hooks: {
                "astro:build:done": async ({ dir }) => {
                    await copyFile(new URL("sitemap-index.xml", dir), new URL("sitemap.xml", dir));
                },
            },
        },
    ],
    vite: {
        plugins: [tailwindcss()],
    },
    site: template.website_url,
    base: template.base,
});
