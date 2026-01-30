import { defineConfig } from 'vite';
import { resolve } from 'path';

// Base URL: Use '/' for Vercel deployment, '/NWSHoldings-website/' for GitHub Pages
export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        products: resolve(__dirname, 'products.html'),
        services: resolve(__dirname, 'services.html'),
        projects: resolve(__dirname, 'projects.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        productDetail: resolve(__dirname, 'product-detail.html')
      }
    }
  }
});
