import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

function redirectRootToVitals() {
  const middleware = (req, res, next) => {
    const pathname = (req.url ?? '').split('?')[0];
    if (pathname === '/' || pathname === '/index.html') {
      res.writeHead(302, { Location: '/my-vitals/' });
      res.end();
      return;
    }
    next();
  };

  return {
    name: 'redirect-root-to-vitals',
    enforce: 'post',
    configureServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
    configurePreviewServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
  };
}

export default defineConfig({
  site: 'https://shubham-shukla-dev.github.io',
  base: '/my-vitals',
  output: 'static',
  vite: {
    plugins: [tailwindcss(), redirectRootToVitals()],
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
