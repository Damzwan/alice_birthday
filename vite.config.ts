import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import glsl from 'vite-plugin-glsl'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), glsl()],
    assetsInclude: ['**/*.glb', '**/*.fbx', '**/*.csv', '**/*.mp3'],
    root: '.',
    build: {
        rollupOptions: {}
    },
    base: './',
})
