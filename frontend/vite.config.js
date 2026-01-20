import { defineConfig } from 'vite';
import { resolve } from 'path';

// Adjust the base to match your repository name for GitHub Project Pages
// Repository detected: NWSHoldings-website
export default defineConfig({
  base: '/NWSHoldings-website/',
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
