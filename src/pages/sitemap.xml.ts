// Mapa del sitio para Google (https://sietesopas.com/sitemap.xml).
// Lista las páginas que deben aparecer en los resultados. Si se agrega una página nueva,
// sumarla aquí. /cookies no va: repite la sección 11 de /politica.
import type { APIRoute } from "astro";

const paginas = ["", "carta/", "promociones/", "terminos/", "politica/"];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const urls = paginas
    .map((ruta) => `  <url><loc>${new URL(base + ruta, site).href}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
