// robots.txt: permite que los buscadores recorran toda la web y les indica dónde está el mapa del sitio.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const mapa = new URL(`${import.meta.env.BASE_URL}sitemap.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${mapa}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
