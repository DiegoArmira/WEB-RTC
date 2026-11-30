# Bitácora — Spec 002
## Activación
ORQ autorizó explícitamente implementación local en worktree preparado. Fetch exclusivo de feature/rtc-hero-carousel; diff fef6a58→a7f2ad7 solo añade handoff.md. Avance lineal sin commit de integración; HEAD a7f2ad7499c48a6c326811557da5b17427ab2181, árbol limpio, upstream origin/feature/rtc-hero-carousel.
Main local preexistente 339b9a64fd5cd612914fed17cd60c2d2393993b4, no coincide con baseline remoto documental 61b0cb8: dato ya reportado al preparar, no corregir main ni moverlo. Verificar conservación al cierre.
Preparación reutilizada: Windows 11 build 22631; Node 22.12.0/npm 10.9.0; npm ci correcto; lockfile SHA256 B0BA9704BE3C19058E0FB2B8A21397AE0AC727CCC0272F21D40F58FD9A245B07. Playwright 1.64.0 / Chromium 1248. Baseline typecheck/build correctos, unitarias 5/5, E2E 8/8, a11y 2/2.
undici 7.30.0 vía jsdom reportado alto por npm audit; sin audit fix, dependencia solo de pruebas no expuesta como servicio en esta ejecución. Revisión separada pendiente.
Skill aplicada antes de código. Cinco referencias H02 inspeccionadas. Hash/tamaño 8/8 y lectura 5/5 previos reutilizados; revalidar derivados al provisionar. Derechos de publicación no acreditados.
Git en sandbox: usar -c safe.directory=C:/REPOSITORIOS/WEB-RTC-SPEC002 por comando, sin persistir configuración.
Context7 resolvió React pero consulta de docs no respondió y se canceló; fallback oficial React 19.3 useEffect, intervalos/suscripciones con cleanup. Sin cambio de arquitectura ni dependencia.


## Test-first
Antes de cambiar producto: npm.cmd run test:run -- src/Hero.test.tsx → exit 1, 7/7 fallos reales (CTA/carrusel/controles/temporizador ausentes). Implementación posterior. Actualizadas solo aserciones obsoletas del hero en regresión; se preservan tarjetas, casos, contacto y las cuatro fotos inferiores.

## Primera integración
Typecheck correcto, unitarias 12/12 y build correcto. E2E inicial: 15/18; dos fallos por TouchInit sin identifier en prueba sintética y uno por overflow real de controles a 320px. Corregidos identifier y wrap de controles con blancos de 44px. Capturas corregidas a scale css para dimensiones reales 1440x900/390x844; el primer lote móvil estaba a densidad del preset. Revisión visual inicial: evitar palabra huérfana en titular, reproducir motivos decorativos de franja H02 con SVG. No es QA independiente ni aceptación ORQ.

## Verificación final y entrega a QA
Tras correcciones: npm.cmd run typecheck y build exit 0; test:run 12/12 (4.97s); test:e2e 18/18 (23.5s); test:a11y 2/2 (6.2s). Axe cero automático también en menú abierto y cuatro estados por proyecto. Sin retries. Capturas exactas verificadas por cabeceras PNG, revisión propia de ocho estados; matriz, limitaciones y escenarios en qa-results.md. Contraste tokens 16.89/7.39/10.23/15.49. Activos privados 8/8 provisionados con SHA/bytes/copia verificados, exclusión por check-ignore. Lockfile sin cambios. QA independiente Office y aceptación ORQ pendientes.

Revisión previa al commit: 13 archivos de texto, ningún binario, activo privado, lockfile, spec ni handoff staged. Main/footer de App idénticos a base (comparación normalizada CRLF); src/content.ts, App.css, package.json y workflows sin cambios. Main local limpio y conservado en 339b9a6. Corregidos únicamente finales de archivo observados por diff --check.
