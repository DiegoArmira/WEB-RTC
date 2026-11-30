# Handoff — Spec 002 RTC
Estado: autorizado para implementación local no productiva por ORQ; activación explícita mediante Codex Remote. No autoejecutar por existencia de este archivo.
## Contrato y alcance
Leer spec.md íntegro, ../AGENTS.md, docs/constitution.md, knowledge/ y .codex/skills/rtc-institutional-design/SKILL.md. Spec revisada en fef6a58bba0a8e2fd1aa000209092091ab9fda56. QA documental Office conforme condicionado; gate técnico local reportado favorable por Codex y ORQ. Rama exclusiva feature/rtc-hero-carousel; baseline remoto main 61b0cb82a357eccc094cd66215df3e63ef5343ff. Trabajar únicamente en worktree Windows 11 ya preparado; no modificar checkout principal. Recuperar sesión existente, evitar ejecuciones paralelas. Verificar HEAD actualizado al commit de este handoff, árbol limpio, upstream y ausencia de cambios inesperados antes de implementar.
## Insumos privados y gate
ORQ proporciona ruta del worktree y carpeta privada de activos mediante mensaje de activación. Usar exclusivamente manifiesto curado y H02-01 a H02-05; no reexplorar Vault. Ocho WebP verificados SHA256 y tamaños 8/8, cinco referencias legibles 5/5 según diagnóstico local. Conservar originales. Revalidar si cambian archivos. Copiar únicamente derivados necesarios a espacio local no versionado, mediante exclusión local explícita verificable (no ocultar código ni cambios relevantes); conservar integración reproducible mediante documentación de nombres, rutas relativas y provisión privada, sin rutas absolutas personales en código. No subir binarios nuevos, fotografías, capturas sensibles ni manifiesto privado a GitHub. No push de implementación mientras dependa de activos no publicables; commits locales de código/documentación solamente, verificar staged diff y ausencia de binarios sensibles antes de commit. No merge, deploy ni force push.
## Entorno y evidencia de preparación
Windows 11; Node v22.12.0, npm 10.9.0, Playwright 1.64.0 y Chromium revisión 1248 disponibles según informe local. npm.cmd ci exitoso y lockfile sin cambios. Baseline: typecheck y build correctos, test:run 5/5, test:e2e 8/8, test:a11y 2/2 sin violaciones automáticas detectadas. Git usa safe.directory acotado al worktree mediante -c si necesario. Mantener sandbox y autorizaciones puntuales. Hallazgo reportado undici@7.30.0 transitivo vía jsdom, severidad alta: registrar para evaluación separada, no audit fix ni cambios de dependencias en esta entrega. Si aparece exposición material, detener y escalar. No asumir que el baseline equivale a aceptación de esta spec.
## Matriz de verificación
| Requisito | AC | Prueba/evidencia |
|---|---|---|
| R01 | AC01 | Comparar H02 con capturas 1440x900 y 390x844; identidad y composición; ORQ valida visualmente. |
| R02–R03 | AC01 | Menú responsive, destinos existentes, cierre móvil, foco y teclado mediante componente/E2E. |
| R04 | AC01 | Titular, copy original accesible, CTA y anclas experiencia, servicios, contacto. |
| R05 | AC02 | Cuatro activos trazados al manifiesto; etiqueta ilustrativa; no atribución ficticia. |
| R06–R07 | AC02 | Autoplay 7s, selección, anterior/siguiente, pausa, swipe, foco/interacción, reanudación explícita, reduced motion. |
| R08 | AC03 | Contraste WCAG AA, foco, no overflow, encuadres y franja cuatro capacidades (2x2 móvil); axe cero en superficie. |
| R09 | AC03 | Dimensiones, carga prioritaria/diferida y layout estable; procedencia y restricciones. |
| R10 | AC04 | Diff limitado, regresión de bloques/contacto, cinco verificaciones reales. |
| Cierre | AC05 | Derivados SDD, matriz R→prueba→resultado, QA independiente, aceptación ORQ. |
## Secuencia de implementación
1. Codex crea plan.md, tasks.md, design-plan.md y bitacora.md en carpeta de la spec. Design plan aplica skill solo a hero, navegación, carrusel y franja R08; demás bloques documentados como preservados. No repetir diseño conceptual. Elevar ambigüedad material antes de código.
2. Definir pruebas proporcionales primero, registrar fallo inicial real cuando aplique. Implementar mínimo necesario R01–R10, sin backend, nuevas dependencias, rediseño de portafolio ni cambios fuera del alcance.
3. Ejecutar npm.cmd run typecheck, build, test:run, test:e2e y test:a11y (cada uno con npm.cmd run); registrar comandos, resultados y conteos reales. No adaptar Playwright a Linux. Capturas exactas en canal privado, incluyendo menú abierto/cerrado, controles y estados relevantes; documentar revisión de contraste y movimiento reducido.
4. Entregar diff/commits locales de código y documentos, lista de archivos, pruebas iniciales/finales, matriz y rutas de evidencia privada, riesgos, instrucciones de preview local y escenarios ORQ. No declarar Done ni aceptación visual.
5. Office realiza QA técnico independiente sin editar producto. Una ronda inicial acotada de corrección por Codex únicamente frente a hallazgos concretos; si persisten, Office evalúa antes de otra iteración. ORQ valida visual y funcionalmente. Publicación requiere autorización separada y acreditación de publicabilidad.
## Paradas
Detener por divergencia inesperada de HEAD, activos ausentes o alterados, ambigüedad material, necesidad de cambio de arquitectura/dependencias/permisos, o imposibilidad de pruebas. No ampliar permisos ni repetir ejecuciones para ocultar fallos. Reportar evidencia y acción mínima. No tocar main. No iniciar otra unidad.
