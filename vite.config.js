import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: false,
        minify: 'terser',
        rollupOptions: {
            output: {
                manualChunks: {
                    'gsap': ['gsap'],
                    'lenis': ['lenis'],
                },
            },
        },
    },
    server: {
        port: 5173,
        open: true,
    },
});
