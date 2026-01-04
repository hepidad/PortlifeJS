import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [preact()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.jsx'),
      name: 'Portlife',
      fileName: (format) => `portlife.${format}.js`,
    },
    rollupOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      // For a standalone widget, we might WANT to bundle preact to make it zero-dependency for the user
      // external: ['preact'], 
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          // preact: 'Preact',
        },
      },
    },
  },
});
