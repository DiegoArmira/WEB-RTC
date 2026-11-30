# Entrega local para QA independiente — Spec 002
Estado: implementación local lista para revisión de Office. No implica aceptación visual/funcional ORQ, cierre F-01 ni autorización de publicación.
## Versión y alcance
Base documental a7f2ad7499c48a6c326811557da5b17427ab2181, rama feature/rtc-hero-carousel; commits locales posteriores consultables con git log. Hero.tsx/Hero.css sustituyen únicamente la apertura. App mantiene literalmente su main y footer; src/content.ts y App.css intactos. Sin cambios de arquitectura, backend, paquetes, lockfile, spec, handoff ni workflows.
Fuentes: spec/handoff, specs/AGENTS.md, docs/constitution.md y architecture-v1.md, corpus knowledge, skill RTC y referencias privadas H02-01 a H02-05. La spec posterior prevalece sobre límites conceptuales históricos de U-02.
## Resultados reales
| Comando | Resultado |
|---|---|
| npm.cmd run test:run -- src/Hero.test.tsx (antes de producto) | exit 1: 7/7 fallaron por comportamiento nuevo ausente |
| npm.cmd run typecheck | exit 0 |
| npm.cmd run build | exit 0 |
| npm.cmd run test:run | exit 0: 12/12 en dos archivos |
| npm.cmd run test:e2e | exit 0: 18/18, móvil y escritorio, 23.5 s |
| npm.cmd run test:a11y | exit 0: 2/2, cero violaciones automáticas en página, 6.2 s |
Además, E2E inspecciona Axe en menú abierto y en las cuatro diapositivas de ambos tamaños exactos. Primera E2E: 15/18, con dos errores en TouchInit de prueba y un overflow real a 320px; corregidos y registrados, sin omitir tests ni retries.
Los 7 tests nuevos de componente verifican 7s/wrap, limpieza, foco/pausa persistente, selección/anterior/siguiente, swipe y preferencia reducida dinámica. Los 5 anteriores conservan regresión excepto expectativas del hero reemplazado. E2E verifica anclas/foco, menú/Escape, imágenes cargadas, reloj de navegador, controles y reflow a 320/390/720/1024/1440px. 720px CSS representa reflow equivalente a 200% sobre un escritorio de 1440px; no sustituye prueba manual de zoom real ni lector de pantalla.
## Matriz R → prueba → resultado
| R / AC | Prueba / evidencia | Resultado |
|---|---|---|
| R01 / AC01 | Capturas H02 comparables, logo original, serif/cursiva, crema/azul/dorado, curva y franja | Revisión propia realizada; aceptación visual ORQ pendiente |
| R02–R03 / AC01 | hero.spec responsive menu/CTA, Escape, selección cierra y enfoca sección existente; mismos destinos | Pasa en ambos proyectos |
| R04 / AC01 | Hero.test copy/CTA; App.test titular, texto canónico accesible y contacto; E2E destinos | Pasa |
| R05 / AC02 | Provisión verificada 8/8 SHA256 y bytes; cuatro imágenes cargadas; etiqueta solo ilustración; sin atribución de proyecto | Pasa local; RP-04 sin acreditar para publicación |
| R06–R07 / AC02 | Hero.test y browser clock 7s, pausa/reanudar, foco, indicadores, flechas, swipe, reduced motion | Pasa |
| R08 / AC03 | Axe página/menú/cuatro estados; reflow 320–1440; cuatro columnas/2x2; foco y contraste | Pasa automático; encuadres/legibilidad final ORQ pendientes |
| R09 / AC03 | WebP responsivo con width/height, primera eager/high y siguientes lazy/low, escena/texto reservados | Pasa carga/dimensiones; revisión manual de crop en evidencia |
| R10 / AC04 | main/footer idénticos por comparación con base, App.css/content intactos; 4 fotografías inferiores y casos/contacto | Pasa regresión y diff |
| Cierre / AC05 | Plan/tasks/design-plan/bitácora, matriz, diff y commit local, evidencia privada | Entregado a revisión; QA Office y aceptación ORQ pendientes |
## Evidencia privada
Carpeta relativa .spec002-private/evidence/, excluida mediante info/exclude. No se incorpora al commit:
- desktop-1440x900-closed.png y desktop-1440x900-slide-1.png a -4.png: PNG exactos 1440×900.
- mobile-390x844-closed.png, mobile-390x844-menu-open.png y mobile-390x844-slide-1.png a -4.png: PNG exactos 390×844.
- desktop-1440x900-opening-1.png a -4.png: región completa de apertura 1440×889.
- mobile-390x844-opening-1.png a -4.png: región completa de apertura 390×1116, incluida franja bajo el primer viewport.
Revisión propia de ocho estados: sujetos visibles sin deformación, layout estable al alternar, texto fijo, franja y separadores presentes. El overlay atenúa las fotografías para legibilidad; validar estética y focalización final contra H02 con ORQ.
Contraste de tokens calculado: blanco/azul 16.89:1, dorado/azul 7.39:1, énfasis claro/azul 10.23:1, azul/crema 15.49:1. Texto sobre fotografía usa degradado azul; Axe no detectó violaciones en los ocho estados. Esto no sustituye QA manual de todos los encuadres/tamaños.
## Provisión y preview reproducibles (Windows)
En este worktree, dependencias y ocho WebP ya están disponibles. No requieren reinstalación.
Para otro checkout autorizado, recibir por canal privado la carpeta curada con manifiesto y ocho derivados (sin copiarlos al historial). Ejecutar:
```powershell
.\scripts\provision-spec002.ps1 -SourceDirectory '<carpeta privada curada>'
git -c safe.directory=C:/REPOSITORIOS/WEB-RTC-SPEC002 check-ignore -v public/private-spec002/hero-01-ilustracion-1920.webp .spec002-private/evidence/desktop.png
npm.cmd run dev -- --host 127.0.0.1 --port 4173
```
Abrir http://127.0.0.1:4173/ . No usar --host 0.0.0.0 ni publicar dist. public/private-spec002 contiene únicamente hero-01-ilustracion, hero-02-entrevista, hero-03-comunidad, hero-04-reunion, cada uno en -1920.webp y -960.webp. El script coteja SHA/bytes del manifiesto privado, valida exclusiones antes de copiar y verifica cada copia. Las rutas del producto son relativas a BASE_URL, sin rutas personales.
Las exclusiones locales exactas /public/private-spec002/ y /.spec002-private/ están en info/exclude (compartido por worktrees); no ocultan código ni documentación. dist está ignorado por regla preexistente y contiene activos privados al compilar: exclusivamente local, sin despliegue.
## Escenarios para Office / ORQ
1. Comparar 1440×900 con H02-01/02/03/04 y 390×844 con H02-05; revisar protagonistas, overlay, jerarquía, curvas y franja completa con scroll.
2. Con movimiento normal, esperar 7s sin entrar al hero: cambia fotografía, texto/CTA quedan fijos. Hover, foco, gesto o selección pausan sin reanudar al salir. Reanudar solo con botón; comprobar pausa, teclado y swipe reales.
3. Activar reduced motion del sistema: no autoplay ni transición. Quitar preferencia: permanece pausado hasta acción explícita.
4. Menú móvil abre/cierra, Escape restaura foco, selección enfoca destino y cierra. Verificar contacto, servicios y experiencia; tabular con foco visible y revisar zoom real/lector de pantalla.
5. Verificar que los cinco bloques inferiores conservan contenido, casos/logos, fotografías y contacto.
Office revisa técnicamente sin editar producto. Una ronda inicial de correcciones concretas; si persisten hallazgos, evaluar antes de otra. ORQ acepta visual y funcionalmente.
## Riesgos y límites
- undici@7.30.0 transitivo de jsdom, severidad alta reportada en preparación, pendiente de evaluación separada. No audit fix ni dependencia añadida.
- Fotografías reales y capturas carecen de acreditación de publicabilidad; no push de esta implementación dependiente de ellas, no subir activos/manifiesto/evidencia, no merge/deploy.
- Main local preexistente 339b9a64fd5cd612914fed17cd60c2d2393993b4 se conserva; el baseline remoto documental es 61b0cb82a357eccc094cd66215df3e63ef5343ff. No se mueve main para igualarlos.
- Pruebas automatizadas no son aceptación visual, audit completo de accesibilidad ni QA independiente.
