# Portfolio SEO, visibility, and measurement
Branch: `feat/portfolio-seo` · Delivery: ask-on-risk · Verification: npm build, static assertions, browser audits.

## Specs
- S1: “Cada versión lingüística tiene una URL accesible y rastreable.” “La detección automática de idioma, si existe, no impide la indexación.”
- S2: “Referencias recíprocas entre idiomas.” “x-default, cuando corresponda.”
- S3: “Etiquetas accesibles.” “Jerarquía de encabezados.” “Conserva el diseño y la identidad profesional existente.”
- S4: “Utiliza JSON-LD válido y coherente con el contenido visible.” “Comprueba si existen configuraciones de Google Search Console.”
- S5: “No cargues etiquetas analíticas no esenciales antes de obtener consentimiento cuando corresponda.” “No crees cuentas o propiedades duplicadas.”
- S6: “Crea un mapa de palabras clave” and “Prepara un plan gratuito para revisar la evolución durante los próximos 30, 60 y 90 días.”
- S7: “No modificar su código, despliegue, configuración, registros DNS, analítica ni propiedades específicas durante esta tarea.” “Coste económico adicional de 0 €.”

## Tasks
- T1 | S1–S3 | inline | verified | RED: invalid `es` alternate; GREEN: build and both localized HTML probes; local Lighthouse accessibility 100 on both routes
- T2 | S4,S7 | inline | partial | local structured data; provider sitemap and indexing status pending
- T3 | S5,S7 | inline | pending | tool inventory, privacy, measurement and verification
- T4 | S3,S6,S7 | inline | pending | performance, brand research, documentation and follow-up

## Log
- L1: Original request in session: “Implementación integral de SEO, analítica y posicionamiento de mi portfolio profesional”, sections 1–27.
- Baseline: production ES/EN 200; HTTP and www 301; nonexistent route 404; static and generated sitemaps cover both routes. Desktop browser Lighthouse SEO 100, accessibility 98, best practices 100. No field data confirmed. Both public RepBuzz URLs returned 200 without project access.
- T1 commit `d45ceec`; native assessment medium / under budget, review not due. T2 preserves the advertised sitemap until account submission history is known.
- T2 local markup and documentation commit `58a7465`; native assessment medium / under budget, review not due. Netlify confirmed `master@cbd4221` Published and Free Legacy. Search Console, Bing, GA4 and GTM require owner sign-in in this browser.
