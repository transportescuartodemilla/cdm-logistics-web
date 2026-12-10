# Transportes Cuarto de Milla · CDM Logistics

Sitio web corporativo y landing page B2B de **Transportes Cuarto de Milla / CDM Logistics** (*Grupo Empresarial Cuarto de Milla S.A. de C.V.*), con base operativa en **Tuxtla Gutiérrez, Chiapas**, y cobertura actual en todo el **estado de Chiapas** y la ruta directa hacia **Coatzacoalcos, Veracruz**.

## Características Principales

- **Diseño minimalista estilo Apple**: tipografía nativa SF Pro / Inter, hero monumental, Bento Grids, alternancia de escenarios claros (`#FFFFFF` / `#F5F5F7`) y oscuros (`#000000`), y barra inferior flotante tipo iOS en móviles.
- **100% Mobile-First y sin dependencias de compilación**: HTML5 semántico, CSS modular y JavaScript diferido compatible con cualquier servidor estático (GitHub Pages, Cloudflare Pages, Netlify o hosting tradicional).
- **SEO técnico integrado**: jerarquía única de `<h1>`, metadatos Open Graph / Twitter Cards, `robots.txt`, `sitemap.xml` y datos estructurados **Schema.org JSON-LD** (`Organization`, `LocalBusiness` y `Service`).
- **Módulos interactivos**:
  - **Nuestros Clientes**: logotipos oficiales en alta calidad (`99 minutos`, `iMile`, `Liverpool`, `Privalia`, `Mercado Libre`, `Zara`, `H&M`).
  - **Servicios y Flota**: selector deslizante de Primera, Media y Última Milla + tarjetas de unidades (`3.5 ton`, `Rabón`, `Torton`, `Tráiler 53'`) conectadas al cotizador.
  - **Mapa Interactivo de Cobertura**: red SVG enfocada en Chiapas y Coatzacoalcos, Veracruz.
  - **Rastreo GPS y POD Digital**: consola de vista previa interactiva por folio.
  - **Cotizador Rápido B2B**: formulario de 5 campos con validación y envío prellenado a WhatsApp.

## Estructura del Proyecto

```text
.
├── index.html               # Página principal HTML5 + SEO + JSON-LD
├── robots.txt               # Reglas de rastreo para buscadores
├── sitemap.xml              # Mapa del sitio XML
├── .nojekyll                # Habilita servicio estático directo en GitHub Pages
├── css/
│   ├── tokens.css           # Paleta, tipografía, radios y curvas de movimiento
│   ├── base.css             # Reset, accesibilidad y tipografía fluida
│   ├── components.css       # Navbar glass, botones, tabs deslizantes, dock móvil
│   └── sections.css         # Estilos por sección (Hero, Clientes, Bento, Mapa, Rastreo)
├── js/
│   ├── services.js          # Control segmentado de servicios y puente al cotizador
│   ├── coverage.js          # Interactividad del mapa Chiapas ↔ Coatzacoalcos
│   ├── tracking.js          # Simulador de rastreo GPS y POD digital
│   ├── quote-form.js        # Validación de cotizador B2B y enlace WhatsApp
│   └── main.js              # Menú móvil, efecto scroll y modales legales
└── assets/
    ├── logo-cdm.png         # Logotipo oficial CDM (transparente)
    ├── favicon-cdm.png      # Favicon oficial del navegador
    ├── apple-touch-icon.png # Ícono para pantalla de inicio iOS/macOS
    ├── images/              # Fotografías editoriales optimizadas
    └── logos/               # Logotipos oficiales de clientes (SVG/PNG)
```

## Vista Previa Local

Desde la carpeta del proyecto ejecuta:

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080/` en tu navegador.

## Checklist Antes de Publicar en Producción

Actualiza los siguientes datos de ejemplo por tus valores definitivos:

1. **WhatsApp oficial** (`529610000000`): en `index.html` y `js/quote-form.js`.
2. **Correo y teléfono** (`contacto@cdmlogistics.com.mx`, `+52 (961) 000 0000`): en `index.html` y `js/main.js`.
3. **Dominio definitivo** (`https://www.cdmlogistics.com.mx/`): en `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` y `sitemap.xml`.

## Publicar en GitHub y GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `cdm-logistics-web`) sin inicializar README ni `.gitignore`.
2. Conecta tu repositorio local y sube la rama `main`:

```bash
git remote add origin https://github.com/transportescuartodemilla/cdm-logistics-web.git
git push -u origin main
```

3. En GitHub, entra a **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` · carpeta `/ (root)` → **Save**.
4. En unos minutos tu sitio quedará publicado en `https://transportescuartodemilla.github.io/cdm-logistics-web/` (y podrás vincular tu dominio propio desde esa misma pantalla).
