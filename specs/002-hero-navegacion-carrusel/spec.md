---
id: 002-hero-navegacion-carrusel
unit: F-01
status: approved_for_implementation_conditionally
date: 2026-11-29
branch: feature/rtc-hero-carousel
---
# Spec 002 — Encabezado, navegación y carrusel RTC
Autorización ORQ en ChatGPT 2026-11-29: avanzar exclusivamente con H02/H03 y detener antes de extender a resto de página. F-01 permanece abierta. Baseline main 61b0cb82a357eccc094cd66215df3e63ef5343ff; rama ya creada y verificada por ChatGPT. Etiqueta no disponible en conector; ORQ acepta continuar sin ella mientras main quede intacta. No merge, deploy, force push, modificación main ni workflow de publicación. 
## Referencias
Vault F-01: https://drive.google.com/drive/folders/1VzqYYXD7Tr1gCq2ohp8gc_E4r-th01Yc ; referencia escritorio H02-01 https://drive.google.com/file/d/1LJT8mrrI3ovBTRp6xQ8BgQXmYUjTbUMY/view ; variantes H02-02/03/04 en carpeta. Adaptación móvil aprobada por ORQ en chat, pendiente transferencia del PNG. Usar specs/AGENTS.md, docs/constitution.md, knowledge/ y .codex/skills/rtc-institutional-design/. Office cura activos y referencias antes de Codex; Codex no reexplora Vault. 
## EARS
- R01 (ubicuidad): El sistema deberá conservar logo original, paleta azul #0D1B3E, dorado #C9A84C, crema #F7F5EF, barra crema y composición fotográfica envolvente con degradado, serif y énfasis dorado cursivo, curvas orgánicas y franja de cuatro capacidades, conforme a bocetos aprobados.
- R02 (estado): Mientras el viewport permita navegación horizontal sin desbordamiento, el sistema deberá mostrar menú horizontal con enlaces a secciones existentes; cuando no lo permita, deberá mostrar menú compacto desplegable con los mismos destinos.
- R03 (evento): Cuando el visitante active un enlace del menú o CTA, el sistema deberá llevarlo a la sección existente correspondiente, sin crear páginas ficticias; cerrar menú móvil tras selección y mantener foco y destino accesibles.
- R04 (ubicuidad): El sistema deberá mantener el titular «Evidencia para decisiones que fortalecen el desarrollo.» y conservar información institucional canónica; la descripción abreviada aprobada visualmente podrá mostrarse en hero sin perder el contenido original accesible. CTA «Conozca nuestro trabajo» a experiencia existente, «Nuestros servicios» a servicios; contacto accesible. No duplicar contacto en menú sin justificación.
- R05 (evento): Cuando cargue el carrusel, el sistema deberá mostrar cuatro imágenes: ilustración autorizada de acompañamiento comunitario, entrevista IMG_7498.JPG, actividad comunitaria IMG_7241.JPG y reunión institucional cuyo original debe identificarse contra boceto aprobado; no usar capturas compuestas como fotografías. Cuando se muestre la ilustración deberá indicar «Imagen ilustrativa» de forma legible.
- R06 (estado): Mientras autoplay esté activo y no exista preferencia de movimiento reducido, el sistema deberá avanzar suavemente cada 7 segundos (default propuesto, decisión técnica reversible), manteniendo textos y CTA fijos.
- R07 (evento): Cuando el visitante use indicadores, anterior/siguiente, swipe o pausa, el sistema deberá responder de forma accesible; cuando enfoque/interactúe con carrusel deberá detener avance automático para no interferir; reanudar solo mediante control explícito. Si reduced motion está activo, no autoplay ni animación significativa.
- R08 (ubicuidad): El sistema deberá adaptar encuadres por imagen y viewport, conservar protagonistas sin deformación, contraste WCAG AA, controles con nombre accesible, foco visible, teclado y táctil, sin desplazamiento horizontal. La franja inferior deberá presentar diagnóstico y análisis, monitoreo y evaluación, fortalecimiento de capacidades, enfoque territorial e inclusión, en cuatro columnas amplias o dos columnas móviles según espacio.
- R09 (ubicuidad): El sistema deberá optimizar imágenes derivadas para web, conservar originales fuera de cambios destructivos, cargar prioritariamente primera imagen y diferir restantes cuando proceda; evitar saltos de layout. No inventar atribución, marcas, cifras ni evidencia. Office revisa derechos/consentimiento/contexto y pantallas; si falta activo independiente o autorización material, detener y reportar.
- R10 (ubicuidad): El sistema deberá conservar íntegros los demás bloques, contenido, datos de contacto y comportamiento existentes; no backend, dependencias nuevas, cambios de portafolio ni corrección editorial fuera de esta entrega.
## AC y evidencia
AC01 R01-R04: capturas comparables escritorio 1440x900 y móvil 390x844, menú abierto/cerrado y navegación CTA; revisión visual ORQ pendiente.
AC02 R05-R07: cuatro activos trazados por origen, ilustración etiquetada, pruebas de transición, selección, pausa, teclado, swipe y reduced motion.
AC03 R08-R09: contraste, foco, encuadres por dispositivo, tamaños de derivados, ausencia desbordamiento y cero violaciones automáticas Axe en superficie.
AC04 R10: diff limitado, regresión de secciones y contacto; npm run typecheck, build, test:run, test:e2e, test:a11y con resultados reales; test-first proporcional.
AC05: commit(s) exclusivamente rama feature, main re-verificado al SHA base, plan.md/tasks.md/design-plan.md/bitacora.md y matriz R→prueba→resultado; QA independiente y entrega local/no productiva para revisión ORQ. No merge/deploy.
## Gate
Autorización agrupada para preparación y ejecución de esta entrega si activos exactos y capacidad Codex disponibles, no para publicación ni resto de F-01. No repetir análisis conceptual ni crear nueva skill; aplicar skill existente; frontend-design opcional si ya disponible. Si falta integración, permiso, activo o ambigüedad material, parar con evidencia y acción mínima. Resolver detalles rutinarios autónomamente. 
