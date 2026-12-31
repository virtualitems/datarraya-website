import { defineConfig } from 'vite'

export default defineConfig({
    publicDir: 'public',
    root: '.',
    build: {
        emptyOutDir: true,
        outDir: 'docs'
    },
    server: {
        open: true,
        port: 3000
    }
})
