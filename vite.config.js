import { resolve } from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), "index.html"),
        "subpaginas/summer-work": resolve(process.cwd(), "subpaginas/summer-work.html"),
        "subpaginas/plazas-empleo": resolve(process.cwd(), "subpaginas/plazas-empleo.html"),
        "subpaginas/internship-trainee": resolve(process.cwd(), "subpaginas/internship-trainee.html"),
        "subpaginas/summer-camp": resolve(process.cwd(), "subpaginas/summer-camp.html"),
        "subpaginas/pasantia-espana": resolve(process.cwd(), "subpaginas/pasantia-espana.html"),
        "subpaginas/instalaciones": resolve(process.cwd(), "subpaginas/instalaciones.html"),
        "subpaginas/sobre-nosotros": resolve(process.cwd(), "subpaginas/sobre-nosotros.html"),
        "subpaginas/galeria": resolve(process.cwd(), "subpaginas/galeria.html"),
        "subpaginas/contacto": resolve(process.cwd(), "subpaginas/contacto.html"),
      },
    },
  },
});
