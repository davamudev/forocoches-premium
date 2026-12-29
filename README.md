<h1 align="center">Forocoches Premium <img src="images/iconos/verified.png" width="26" alt=""></h1>

<p align="center">
  Oculta los hilos y usuarios que no te interesan, destaca los que sí y navega sin publicidad.<br>
  Un <b>userscript</b> para Forocoches que funciona en el móvil y en el ordenador, con los cuatro diseños del foro.
</p>

<p align="center">
  <a href="https://github.com/davamudev/forocoches-premium/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/davamudev/forocoches-premium/ci.yml?branch=develop&style=flat&logo=github&label=CI" alt="Estado de CI"></a>
  <a href="https://github.com/davamudev/forocoches-premium/releases/latest"><img src="https://img.shields.io/github/v/release/davamudev/forocoches-premium?style=flat&label=versi%C3%B3n&color=FD5D4D" alt="Última versión"></a>
  <a href="https://github.com/davamudev/forocoches-premium/releases"><img src="https://img.shields.io/github/downloads/davamudev/forocoches-premium/total?style=flat&label=descargas&color=3FAFBC" alt="Descargas"></a>
  <a href="#instalación"><img src="https://img.shields.io/badge/Tampermonkey-compatible-00485B?style=flat&logo=tampermonkey&logoColor=white" alt="Compatible con Tampermonkey"></a>
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/dependencias-0-2EA44F?style=flat" alt="Sin dependencias en ejecución">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/davamudev/forocoches-premium?style=flat&label=licencia&color=8E44AD" alt="Licencia MIT"></a>
  <img src="https://visitor-badge.laobi.icu/badge?page_id=Skjolberg.forocoches-premium&left_text=visitas&right_color=%23555555" alt="Visitas">
</p>

<p align="center">
  <a href="#qué-incluye">Qué incluye</a> ·
  <a href="#instalación">Instalación</a> ·
  <a href="#primeros-pasos">Primeros pasos</a> ·
  <a href="#compatibilidad">Compatibilidad</a> ·
  <a href="#configuración">Configuración</a> ·
  <a href="#privacidad">Privacidad</a> ·
  <a href="#desarrollo">Desarrollo</a> ·
  <a href="CHANGELOG.md">Novedades</a>
</p>

<p align="center">
  <img src="images/readme/portada.webp" width="100%" alt="Forocoches Premium en el móvil: listado con hilos resaltados, hilo con el OP destacado y un mensaje ignorado, panel de configuración y pole automática">
</p>

> [!IMPORTANT]
> Este proyecto es **independiente y no oficial**. No está afiliado, asociado, autorizado, respaldado ni en modo alguno vinculado a Forocoches.com, marca registrada de sus respectivos propietarios. No representa a Forocoches.com ni forma parte del mismo equipo, negocio o marca.

## Qué incluye

| Función | Qué hace |
|---|---|
| **Filtrar hilos** | Oculta hilos por palabras clave en el título o por autor. Al final del listado queda un resumen con el enlace y el motivo de cada hilo oculto. |
| **Resaltar hilos** | Da un color propio a los hilos sin respuestas y a los que coinciden con tus grupos de usuarios o de palabras. |
| **Destacar al OP** | Marca los mensajes del autor del hilo con borde, fondo y la etiqueta 📌 OP, en cualquier página del hilo. |
| **Ignorar usuarios** | Añade un botón **Ignorar** a cada mensaje. El usuario pasa a tu lista y a la de Forocoches, y se ocultan sus mensajes. |
| **Notas privadas** | Guarda una nota sobre cualquier usuario desde sus mensajes y consúltala también en su perfil. |
| **Pole automática** | Busca el primer hilo sin respuestas, escribe tu mensaje y lo envía. Si no hay ninguno en la página actual, sigue hasta la página 35. |
| **Bloquear publicidad** | Elimina banners, anuncios flotantes y avisos promocionados. |
| **Moverse por la página** | Botones flotantes para subir y para bajar a la caja de respuesta. |
| **Copia de seguridad** | Exporta e importa en un archivo JSON la configuración, las listas, los grupos y las notas. |

<p align="center">
  <img src="images/readme/detalle.webp" width="100%" alt="Resumen de hilos ocultos y pestañas del panel: palabras clave con categorías, usuarios ignorados y grupos de resaltado">
  <br>
  <sub>Hilos ocultos y su motivo · Palabras clave por categorías · Usuarios ignorados · Grupos de resaltado</sub>
</p>

<p align="center">
  <img src="images/readme/notas.webp" width="100%" alt="Nota privada sobre un usuario: editándola desde su mensaje en el ordenador y visible en su perfil desde el móvil">
  <br>
  <sub>Notas privadas, en los mensajes y en el perfil</sub>
</p>

<p align="center">
  <img src="images/readme/escritorio.webp" width="100%" alt="Listado del foro en el ordenador con hilos resaltados y el panel abierto en las opciones de color">
  <br>
  <sub>Hilos resaltados y opciones de color en el ordenador. Contenido de ejemplo.</sub>
</p>

## Instalación

El script necesita un gestor de userscripts, una extensión gratuita del navegador. Con el gestor ya instalado, basta un clic:

<p>
  <a href="https://update.greasyfork.org/scripts/584093/Forocoches%20Premium.user.js"><img src="https://img.shields.io/badge/Instalar_el_script-FD5D4D?style=for-the-badge&logo=tampermonkey&logoColor=white" alt="Instalar el script"></a>
  <a href="https://github.com/davamudev/forocoches-premium/releases/latest/download/forocoches-premium.user.js"><img src="https://img.shields.io/badge/Descargar_%C3%BAltima_versi%C3%B3n-1F4447?style=for-the-badge&logo=github&logoColor=white" alt="Descargar la última versión"></a>
</p>

<details open>
<summary><b>Windows, macOS y Linux</b></summary>

1. Instala [Tampermonkey](https://www.tampermonkey.net/) en Chrome, Edge, Brave, Opera o Firefox. En Firefox también sirve [Greasemonkey](https://www.greasespot.net/).
2. En los navegadores basados en Chromium, permite que ejecute scripts de usuario:
   - **Chrome 138 o posterior:** en `chrome://extensions`, abre los detalles de Tampermonkey y activa el permiso de scripts de usuario (*Allow User Scripts*).
   - **Edge y versiones anteriores de Chrome:** activa el modo de desarrollador en la página de extensiones.
3. Abre el [enlace de instalación](https://update.greasyfork.org/scripts/584093/Forocoches%20Premium.user.js) y pulsa **Instalar**.

</details>

<details>
<summary><b>Android</b></summary>

1. Instala [Firefox](https://play.google.com/store/apps/details?id=org.mozilla.firefox) desde Google Play.
2. Añade [Tampermonkey](https://addons.mozilla.org/es-ES/firefox/addon/tampermonkey/) desde la tienda de complementos de Firefox.
3. Abre en Firefox el [enlace de instalación](https://update.greasyfork.org/scripts/584093/Forocoches%20Premium.user.js) y pulsa **Instalar**.

**¿Usabas Kiwi Browser?** Dejó de mantenerse en enero de 2025 y ya no está en Google Play. Antes de cambiar, exporta tus datos desde la pestaña **Config** del panel e impórtalos después en Firefox.

</details>

<details>
<summary><b>iPhone y iPad</b></summary>

1. Instala [Userscripts](https://apps.apple.com/es/app/userscripts/id1463298887) desde la App Store. Es gratuita y necesita iOS 15.1 o posterior.
2. Actívala en **Ajustes → Safari → Extensiones** (desde iOS 18, **Ajustes → Apps → Safari → Extensiones**) y dale permiso para `forocoches.com`.
3. Abre en Safari el [enlace de instalación](https://update.greasyfork.org/scripts/584093/Forocoches%20Premium.user.js), despliega el menú de extensiones de la barra de direcciones, entra en **Userscripts** y acepta la instalación.

**Alternativa manual:** descarga [`forocoches-premium.user.js`](https://github.com/davamudev/forocoches-premium/releases/latest/download/forocoches-premium.user.js), guárdalo en la carpeta de scripts que tengas elegida en la app Userscripts y abre una vez la extensión en Safari para que lo detecte.

</details>

## Primeros pasos

1. Entra en el foro. Abajo a la derecha aparecen los botones flotantes: ▲ sube, ▼ baja a la caja de respuesta (o al final de la página), 🏎️ hace la pole y el último abre el panel.
2. En **Usuarios**, pulsa **Sincronizar** para traer tu lista de ignorados de Forocoches. Se suma a la que ya tengas, nunca la sustituye.
3. En **Palabras**, escribe una por línea o añade una categoría completa, y pulsa **Guardar palabras**.
4. En **Resaltado**, crea grupos de usuarios o de palabras y elige un color para cada uno.
5. En **Config**, activa solo lo que vayas a usar.

> [!WARNING]
> El botón de la pole publica un mensaje real con tu cuenta. Revisa el texto en **Config → Mensaje para Pole** antes de usarlo, u oculta el botón si no lo quieres.

## Compatibilidad

El script detecta qué diseño usas y se adapta. No hay que configurar nada.

<p align="center">
  <img src="images/readme/disenos.webp" width="100%" alt="Forocoches Premium en los cuatro diseños del foro: nuevo y antiguo, en PC y en móvil">
</p>

| | Móvil nuevo | Móvil antiguo | PC nuevo | PC antiguo |
|---|:-:|:-:|:-:|:-:|
| Ocultar y resaltar hilos por palabra | ✅ | ✅ | ✅ | ✅ |
| Ocultar y resaltar hilos por autor | ✅ | — | ✅ | ✅ |
| Resaltar hilos sin respuestas | ✅ | ✅ | ✅ | ✅ |
| OP destacado, botón Ignorar y notas | ✅ | ✅ | ✅ | ✅ |
| Pole automática y bloqueo de publicidad | ✅ | ✅ | ✅ | ✅ |

## Configuración

Todo se cambia desde la pestaña **Config** del panel.

| Opción | Por defecto | Qué hace |
|---|:-:|---|
| **Hilos** | | |
| Auto-minimizar al guardar palabras | No | Cierra el panel al guardar las palabras clave. |
| Ocultar hilos por autor | Sí | Oculta los hilos creados por usuarios de tu lista de ignorados. |
| Hilos por página *(experimental)* | 40 | Con 80, 120 o 160, suma al listado los hilos de las páginas siguientes. |
| **Resaltados** | | |
| Resaltar hilos sin respuestas | Sí | Marca los hilos con 0 mensajes. |
| Color 0 respuestas | `#FFF3CD` | Color de fondo de los hilos sin respuestas. |
| Resaltar mensajes del OP | Sí | Marca los mensajes del autor del hilo. |
| Color resaltado OP | `#FFE0B2` | Color de fondo de los mensajes del OP. |
| Priorizar resaltado sobre ocultado | No | Si un hilo cumple las dos condiciones, lo resalta en lugar de ocultarlo. |
| **Mensajes** | | |
| Mostrar placeholder al ocultar | Sí | Deja el aviso «Mensaje de usuario ignorado» en lugar de quitar el mensaje del todo. |
| Desactivar ocultación de mensajes | No | Muestra todos los mensajes y no añade los botones **Ignorar**. |
| **Usuarios** | | |
| Auto-minimizar al añadir/eliminar usuarios | Sí | Cierra el panel al cambiar la lista. |
| Redirigir al subforo al ignorar OP | Sí | Vuelve al listado cuando ignoras al autor del hilo desde el panel. |
| Recargar página al ignorar | Sí | Recarga el hilo al pulsar **Ignorar** en un mensaje. |
| **Publicidad** | | |
| Bloquear publicidad | Sí | Elimina banners, anuncios y avisos promocionados. |
| **Interfaz** | | |
| Botón Subir arriba · Botón Bajar abajo · Botón Pole | Sí | Muestra u oculta cada botón flotante. |
| Mensaje para Pole | `Pole` | Texto que se publica al hacer la pole. |
| Buscar en páginas siguientes | Sí | Sigue buscando hilos sin respuestas hasta la página 35. |

### Palabras clave

Coinciden por **palabra completa**, sin distinguir mayúsculas ni acentos. El asterisco sirve de comodín.

| Escribes | Oculta | No oculta |
|---|---|---|
| `futbol` | ¿**Fútbol** o baloncesto? | **Futbol**istas ya retirados |
| `pp` | El **PP** presenta su programa | Una a**pp** para controlar gastos |
| `polit*` | Los **políticos** y la **política** | El Metro**polit**ano se llena |
| `real madrid` | El **Real Madrid** gana en casa | La **Real** Sociedad gana en casa |

Si no quieres empezar de cero, el panel incluye seis categorías que puedes añadir, una a una o todas juntas, y después retocar:

| Categoría | Palabras | Ejemplos |
|---|:-:|---|
| Política | 33 | gobierno, elecciones, congreso, impuesto |
| Fútbol | 69 | champions, fichaje, laliga, mundial |
| Anime | 52 | manga, one piece, dragon ball, ghibli |
| Videojuegos | 60 | ps5, nintendo, steam, minecraft |
| Cripto | 60 | bitcoin, ethereum, nft, blockchain |
| +18 | 30 | +18, nsfw, contenido sensible |

## Privacidad

- **Tus datos se quedan en tu navegador.** Listas, notas y configuración se guardan en `localStorage`. No hay servidor propio, cuentas ni estadísticas de uso.
- **Solo se conecta a forocoches.com**, con tu propia sesión: para sincronizar y actualizar tu lista de ignorados, averiguar quién es el OP y cargar más páginas del listado.
- **Sin permisos especiales.** Usa `@grant none` y solo se ejecuta en `https://forocoches.com/foro/*`.
- **Haz copia de seguridad.** Si borras los datos del navegador, pierdes también los del script. Expórtalos desde **Config → Exportar / Importar**.

## Desarrollo

Necesitas Node.js 20 o posterior.

```bash
git clone https://github.com/davamudev/forocoches-premium.git
cd forocoches-premium
npm ci
npm run build
```

El resultado es un único archivo, `dist/forocoches-premium.user.js`, listo para cargarlo en el gestor de scripts.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Recompila cada vez que guardas un cambio |
| `npm run build` | Comprueba los tipos y genera el userscript |
| `npm run typecheck` | Comprueba los tipos del código y de los tests |
| `npm test` | Ejecuta los tests con Vitest y jsdom |

### Arquitectura

TypeScript y Vite, sin dependencias en ejecución: solo el DOM y `localStorage`. Un adaptador por diseño concentra las diferencias entre las cuatro versiones del foro.

```mermaid
flowchart LR
  main["main.ts<br/>arranque y navegación"] --> runner["runner.ts<br/>detecta la página"]
  observer["observer.ts<br/>cambios en el DOM"] --> runner
  runner --> listado["Listado<br/>filtros, resaltados y pole"]
  runner --> hilo["Hilo<br/>ignorados, OP y notas"]
  runner --> perfil["Perfil<br/>notas"]
  listado --> adapter["dom-adapter.ts<br/>cuatro diseños"]
  hilo --> adapter
  main --> panel["ui/<br/>panel y botones"]
  panel --> storage[("localStorage")]
  runner --> storage
```

<details>
<summary><b>Estructura del código</b></summary>

```
src/
├── main.ts             # Arranque, navegación (History API) y ejecuciones diferidas
├── runner.ts           # Detecta la página y coordina las funciones, incluida la pole
├── observer.ts         # MutationObserver para el contenido dinámico
├── dom-adapter.ts      # Detección del diseño y operaciones del DOM de cada uno
├── threads.ts          # Extrae los hilos del listado
├── hide-threads.ts     # Oculta y resalta hilos
├── hide-posts.ts       # Oculta mensajes, botón Ignorar y resaltado del OP
├── hide-ads.ts         # Bloqueo de publicidad
├── user-notes.ts       # Notas privadas en mensajes y perfiles
├── pagination.ts       # Más hilos por página (experimental)
├── ignore-fc.ts        # Sincronización con la lista de ignorados de Forocoches
├── fc-api.ts           # Peticiones al foro y lectura de sus páginas
├── config.ts           # Lectura y escritura de opciones
├── storage.ts          # localStorage, validación, exportar e importar
├── selectors.ts        # Selectores compartidos
├── toast.ts            # Avisos en pantalla y logs de depuración
├── types.ts            # Tipos compartidos
├── utils.ts            # Utilidades de texto
└── ui/
    ├── index.ts         # Panel y botones flotantes
    ├── tab-users.ts     # Pestaña Usuarios
    ├── tab-words.ts     # Pestaña Palabras
    ├── tab-highlight.ts # Pestaña Resaltado
    ├── tab-config.ts    # Pestaña Config
    ├── presets.ts       # Categorías de palabras
    └── styles.ts        # Colores y estilos
```

</details>

Los tests se ejecutan sobre el HTML de referencia de `dom/`, con cuatro páginas de cada diseño, y nunca acceden a la red. Al fusionar en `master`, GitHub Actions publica la versión indicada en `package.json` junto con sus notas del [CHANGELOG](CHANGELOG.md).

### Informar de un fallo

Abre un [issue](https://github.com/davamudev/forocoches-premium/issues) con el diseño del foro, el navegador y la versión del script, que aparece al pie del panel. Para ver los logs, ejecuta `localStorage.fc_debug = '1'` en la consola del navegador, recarga la página y muestra también los mensajes de nivel *Verbose*.

## Licencia

[MIT](LICENSE)
