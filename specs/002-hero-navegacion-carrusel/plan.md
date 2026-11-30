# Plan técnico — Spec 002
Inicio autorizado por ORQ en esta sesión. Base documental: a7f2ad7499c48a6c326811557da5b17427ab2181; rama feature/rtc-hero-carousel, upstream homónimo, árbol limpio. Solo ejecución local no productiva.
1. Conservar preparación comprobada: npm ci, Node 22.12.0/npm 10.9.0, Chromium 1248, baseline tipos/build, 5 unitarias, 8 E2E y 2 a11y aprobados.
2. Aplicar spec.md, handoff.md, specs/AGENTS.md, docs/constitution.md y architecture-v1.md, corpus knowledge y skill RTC. Referencias privadas curadas H02-01 a H02-05; no reexplorar Vault.
3. Crear pruebas de comportamiento antes del producto: identidad/CTA, cuatro diapositivas, reloj 7s, pausa persistente por foco/interacción, reanudación explícita, reduced motion dinámico, controles y swipe. Registrar rojo real.
4. Extraer encabezado a Hero.tsx y Hero.css. React y API DOM existentes; cero dependencias nuevas. App conserva los cinco bloques inferiores y sus datos. Gestionar foco de anclas sin rutas nuevas.
5. Provisionar ocho WebP en public/private-spec002/ con exclusión local exacta en info/exclude. Evidencia en .spec002-private/. Verificar exclusión y SHA256; nunca stagear binarios ni manifiesto privado.
6. Ejecutar cinco controles, registrar evidencia exacta 1440x900 y 390x844, estados/menu/diapositivas y regresión. Entregar QA independiente; no aceptación ORQ, push, integración ni publicación.
Documentación React: consulta Context7 iniciada pero sin respuesta; fallback oficial https://react.dev/reference/react/useEffect (React 19.3), limpieza de intervalos y suscripciones. No se transmitieron datos privados.
