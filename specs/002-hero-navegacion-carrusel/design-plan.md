# Plan visual verificable — Spec 002
Fuentes: spec R01–R10 y handoff; skill rtc-institutional-design; knowledge/ux-conceptual-v1.md §§1–5, copy-web-v1.md §§1/6, recorrido-conceptual.html, manifiesto-activos.md y restricciones-publicacion.md; docs/architecture-v1.md. H02-01/02/03/04 escritorio y H02-05 móvil leídas, no usadas como fotografías.
## Propósito y composición
Audiencia: instituciones públicas, organizaciones y cooperación que evalúan consultoría para desarrollo. Acción principal: Conozca nuestro trabajo → #experiencia; secundaria Nuestros servicios → #servicios; contacto directo desde barra.
Concepto: evidencia territorial de RTC en una apertura azul envolvente, con marca original sobre crema, serif de lectura institucional y énfasis dorado, que desemboca en cuatro capacidades.
Escritorio:
[logo original | Inicio · Servicios · Portafolio · Capacidades | Ir a contacto]
[foto envolvente, degradado azul izquierdo                                  ]
[lema / h1 serif blanco y cursiva dorada | protagonistas hacia derecha      ]
[descripción abreviada · CTA experiencia / servicios |                      ]
[anterior · 4 indicadores · siguiente · pausa / etiqueta ilustrativa       ]
[onda crema / diagnóstico | monitoreo | fortalecimiento | territorialidad ]
[servicios] [capacidades] [experiencia] [evidencia] [contacto]: preservados.
Móvil:
[logo | Menú]
[foto superior, protagonistas / transición a azul inferior]
[lema · título · descripción · dos CTA adaptables]
[controles + etiqueta] [curva]
[diagnóstico | monitoreo]
[fortalecimiento | territorialidad]
[cinco bloques existentes en su orden, preservados]
## Decisiones concretas
Paleta exacta azul #0D1B3E, dorado #C9A84C, crema #F7F5EF; blanco sobre azul con opacidad suficiente de overlay. Georgia local serif para titular y cursiva dorada; Segoe UI existente para navegación/cuerpo; sin fuentes remotas. Titular canónico intacto; descripción breve de H02 y presentación canónica completa disponible para lectores de pantalla. Logo original sin redibujar.
Contenedor ~1200px, márgenes fluidos 24–80px. Hero amplio de ~620px en desktop; móvil imagen arriba y texto sobre azul, altura por contenido sin recortes de texto. Curvas SVG decorativas y franja 4 columnas/2x2. La franja reproduce mediante SVG decorativo los motivos ya aprobados en H02 (barras, capas, personas y ubicación); no añade marcas ni activos raster. Texto y separadores conservan jerarquía.
Activos: hero-01 ilustración 1672×941 / 960×540, hero-02 entrevista, hero-03 comunidad, hero-04 reunión 1920×1440 / 960×720. object-fit cover solo en carrusel, posición inicial 70% 50%, 65% 50%, 65% 55%, 65% 55%; revisar protagonistas por viewport. Primera imagen eager/high, siguientes lazy/low; dimensiones y escenario reservados. Referencias H02 nunca se incrustan. RP-04 sigue pendiente para publicar.
## Interacción y contraste
Barra horizontal cuando cabe (umbral inicial 1050px), menú móvil disclosure con aria-expanded, Escape devuelve foco, selección cierra y enfoca sección real. Mismos destinos en ambos modos; contacto una sola vez. Primer enlace preserva atajo contacto por orden de teclado, composición CSS lo muestra a la derecha.
Carrusel con región nombrada, botones nativos >=44px, indicadores con estado y nombres, flechas, swipe horizontal, pausa por entrada de puntero/foco/interacción; solo botón explícito reanuda. Reduced motion inicial y cambios de preferencia anulan autoplay/transiciones; no reanudar al quitar preferencia. Texto/CTA no rotan. Etiqueta Imagen ilustrativa solo en imagen sintética. Controles sobre azul opaco; foco visible blanco/azul según superficie.
Contraste se verifica con Axe y cálculo de tokens; fotos no son fondo sin overlay para texto. Sin overflow y controles accesibles a 320px/zoom.
## Aprobaciones
No hay decisión conceptual pendiente para esta entrega local. QA Office y aceptación visual/funcional ORQ pendientes. Publicabilidad y publicación requieren autorización separada. No alterar otros bloques.
