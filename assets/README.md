# assets/

Placez ici vos images et autres assets statiques utilisés par le site.

Expected file:
- `pathe.jpg` — image de profil utilisée par `components/Navbar.tsx` et `components/Hero.tsx`.

Notes & options:
- Currently the components reference `./assets/pathe.jpg`.
  - If you run the dev server at the project root this path should resolve to `/assets/pathe.jpg`.
  - For Vite, you may prefer to place static files in the `public/` directory (e.g. `public/assets/pathe.jpg`) and reference them as `/assets/pathe.jpg`.
  - Alternatively, you can import images from `src/assets` in the components (e.g. `import pathe from '../assets/pathe.jpg'`) so the bundler handles them.

If you want, I can:
- move an uploaded `pathe.jpg` into this folder for you, or
- switch the components to use `/assets/pathe.jpg` (for `public/`) or to use an import-based approach.

Merci de déposer `pathe.jpg` dans ce dossier pour que l site affiche correctement votre photo.