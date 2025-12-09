import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carrega variáveis de ambiente baseadas no modo atual.
  // O path '.' refere-se ao diretório atual (evita erros de tipagem com process.cwd()).
  // O terceiro argumento '' garante que carregue todas as vars (incluindo API_KEY da Vercel).
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react()],
    define: {
      // Substitui process.env.API_KEY pelo valor da variável de ambiente durante o build
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
      // Define process.env como um objeto vazio para evitar erros de "process is not defined"
      // e evita vazar outras variáveis do ambiente de build.
      'process.env': {}
    }
  }
})