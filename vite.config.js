import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import {viteSingleFile} from 'vite-plugin-singlefile'
export default defineConfig(({mode})=>({plugins:[react(),tailwind(),mode==='single'&&viteSingleFile()]}))
