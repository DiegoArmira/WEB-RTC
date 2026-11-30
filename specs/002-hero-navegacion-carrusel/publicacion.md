# Publicación de Spec 002 — autorización y restauración
ORQ autorizó en esta sesión publicar Spec 002 en el repositorio existente WEB-RTC y confirmó expresamente que la revisión de consentimiento, privacidad, documentos, pantallas y marcas está acreditada para las tres fotografías del carrusel. Autorizó sus seis WebP derivados y los dos WebP de la ilustración.
Esta decisión sustituye la restricción histórica de uso exclusivamente local para estos ocho derivados exactos. No autoriza subir el manifiesto privado, capturas de QA, evidencias internas, originales ni otros activos. El nombre histórico public/private-spec002 se conserva para evitar cambios funcionales: sus ocho archivos pasan a ser publicables por esta autorización específica.
## Alcance
Commit de implementación: fc968bf86685139824fca01c601a267a6128dfbf, revisado: 13 archivos de texto, sin binarios privados ni patrones de credenciales detectados. Se añade únicamente este registro y los ocho WebP autorizados; no cambian componente, pruebas, dependencias, lockfile, spec, main ni workflow.
## Despliegue previsto
GitHub Pages existente mediante GitHub Actions; workflow pages-preview.yml, evento manual workflow_dispatch con ref feature/rtc-hero-carousel. Build VITE_DEPLOY_BASE=/WEB-RTC/. Solo dist del checkout de esa Feature; no usar dist local previo ni copiar carpetas privadas al artefacto. HTTPS existente, sin dominio nuevo.
La publicación debe verificarse en ejecución exitosa y página real antes de declararla disponible. No considerar este documento prueba de despliegue exitoso.
## Estado anterior y restauración
Último despliegue anterior observado: run 38034304940, main remoto en 61b0cb82a357eccc094cd66215df3e63ef5343ff. Fuente Pages: GitHub Actions; URL https://diegoarmira.github.io/WEB-RTC/ . No hay artefactos conservados en ese run según API consultada.
Conservar el commit anterior y usar una referencia de restauración que apunte a 61b0cb82a357eccc094cd66215df3e63ef5343ff. Para restaurar, despachar el mismo workflow sobre esa referencia y comprobar su SHA y despliegue, sin reset, merge ni modificación de main. Si se usa main como referencia, verificar antes que siga exactamente en ese SHA.
El despliegue anterior no se sustituye hasta que la nueva ejecución termine correctamente. Cambiar la publicación reemplaza la versión visible del mismo sitio; los commits fuente anteriores permanecen intactos.
## Ocho derivados autorizados
Los SHA256 siguientes fijan los archivos aprobados; no se publica el manifiesto privado ni sus enlaces originales.


| Archivo | Bytes | SHA256 |
|---|---:|---|
| hero-01-ilustracion-1920.webp | 227712 | 34fab8619889556f7d01a5756db6d06fbdb3d95f3e03848b8305770f104a5868 |
| hero-01-ilustracion-960.webp | 115240 | 0c4153df388a47817dbace41ab829e9b15e2aa1f4634723ed6193c4417d2930c |
| hero-02-entrevista-1920.webp | 332576 | 20568a0345741a866247e2774a84cb1f0e551e320272d816608161d3c78e3e5d |
| hero-02-entrevista-960.webp | 101338 | b46bbe21a9fec0611ab70339a01d589dc739748baa2d6bd6d98b26b391d9c1a4 |
| hero-03-comunidad-1920.webp | 308766 | a79e0d267a99ac4e13c1d0547c6dc7c7c840ee6a432b70e4807e7dc5fa74fe9f |
| hero-03-comunidad-960.webp | 102792 | 0385555a3e2e07fa1b1fba8f40d25b72be5da67bc1cdc03131550f805e089a14 |
| hero-04-reunion-1920.webp | 309656 | a7d28084789adfafb90be8948e347555d53e15c73cd7aadd31740a5495173802 |
| hero-04-reunion-960.webp | 104710 | 8716b8b46d3576cace222bac0135b63674dea25ad2900a0db8118acbc43e77f1 |
