/** Ruta de un archivo de `public/` respetando la base del sitio (GitHub Pages sirve bajo /<repo>/). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
