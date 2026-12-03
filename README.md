# Segunda Hoja · web (versión básica)

Web de compraventa de libros de segunda mano entre estudiantes de la UC3M: cada libro que encuentra nuevo dueño suma una hoja a tu árbol.
Es la versión básica del mock-up v0.4, hecha para el **proyecto simulado del Reto 2** (Dirección de Proyectos de Ingeniería Informática, UC3M).

![Mock-up v0.4](docs/mockup-tablero-v0.4.png)

## Enlaces del proyecto

| Dónde | Qué hay |
| --- | --- |
| [Linear · Reto 2 · Simulación](https://linear.app/proyectos-r2/project/reto-2-simulacion-91ffd4da89d3) | Etapas (milestones) e issues del desarrollo |
| [Ficha del proyecto web](https://linear.app/proyectos-r2/document/ficha-del-proyecto-web-4dd4ad9dfdb9) | Resumen, enlaces y estado de cada issue (documento de Linear) |
| [Guía de configuración](https://linear.app/proyectos-r2/document/guia-de-configuracion-linear-github-y-cloudflare-388ae889d76e) | Cómo se conectan Linear, GitHub y Cloudflare (documento de Linear) |
| [Drive · SGH · Web (simulación)](https://drive.google.com/drive/folders/1nW9FsbiNvQ1FrjpVzlTNiGelli3Y2d01) | Imágenes del mock-up y capturas de la web |
| [PRO-6 · Mock-up de la web](https://linear.app/proyectos-r2/issue/PRO-6/mock-up-de-la-web-6-pantallas) | Origen del diseño |

## Qué incluye (Etapa 1 · lo imprescindible)

| Pantalla | Ruta | Issue |
| --- | --- | --- |
| Inicio con el árbol que crece | `#/` | [PRO-40](https://linear.app/proyectos-r2/issue/PRO-40) |
| Catálogo con búsqueda y filtros | `#/explorar` | [PRO-41](https://linear.app/proyectos-r2/issue/PRO-41) |
| Ficha del libro y compra simulada | `#/libro/:id` | [PRO-42](https://linear.app/proyectos-r2/issue/PRO-42) |
| Publicar un libro con ISBN | `#/publicar` | [PRO-43](https://linear.app/proyectos-r2/issue/PRO-43) |
| Mi árbol y Perfil | `#/arbol`, `#/perfil` | [PRO-39](https://linear.app/proyectos-r2/issue/PRO-39) |

Pendiente: recomendaciones «Para ti» ([PRO-45](https://linear.app/proyectos-r2/issue/PRO-45)) y piloto con bibliotecas ([PRO-46](https://linear.app/proyectos-r2/issue/PRO-46)).

Es una simulación: los libros son de ejemplo (`public/data.js`), la compra no cobra nada y lo que publicas se guarda solo en tu navegador (`localStorage`). En Perfil hay un botón para reiniciar la demo.
ISBN de prueba para publicar: `9788437601489` (*El sí de las niñas*).

## Ejecutar en local

No hay dependencias ni paso de build.

```bash
npm run dev        # sirve public/ en http://localhost:5173
npm run check      # comprueba la sintaxis del JavaScript
```

## Despliegue (Cloudflare Workers)

Producción: **https://sgh.tmp.arrospide.dev**. `wrangler.jsonc` sirve `public/` como web estática, asocia ese dominio al Worker y activa las URL de vista previa en `workers.dev`. Para desplegar automáticamente ([PRO-44](https://linear.app/proyectos-r2/issue/PRO-44)):

1. Cloudflare → Workers & Pages → Create → Import a repository → `segunda-hoja-web`.
2. Build command vacío; deploy command `npx wrangler deploy`; activar los builds de otras ramas (`npx wrangler preview`).
3. Cada push a `main` publica en `sgh.tmp.arrospide.dev` y cada PR recibe una URL de vista previa en `workers.dev`.

## Cómo trabajamos

- Cada cambio sale de una issue de Linear. Copia el nombre de la rama desde la issue (`Ctrl/Cmd + Shift + .`).
- La PR lleva `Closes PRO-xx` en la descripción para que Linear mueva la issue a Done al fusionar.

## Estructura

```
public/
  index.html   # esqueleto y barra de navegación
  styles.css   # estilos (colores y tipografías del mock-up)
  data.js      # libros, niveles del árbol y tarifas de ejemplo
  app.js       # rutas, pantallas y estado
docs/          # mock-up de referencia
wrangler.jsonc # configuración de Cloudflare
```
