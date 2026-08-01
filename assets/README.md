# Imágenes pendientes

El maquetado ya reserva el espacio exacto de cada imagen (con `width`/`height`,
así no hay saltos de layout). Solo hay que generar los archivos y dejarlos en
esta carpeta con **el nombre exacto** de la columna «Archivo».

| Archivo | Tamaño | Formato | Prompt sugerido |
|---|---|---|---|
| `hero-retrato.png` | 1000 × 1000 | PNG **con fondo transparente** | Persona sonriendo apoyada en la mano frente a un portátil, camisa blanca, taza de café al lado, luz suave y natural, recorte de medio cuerpo, fondo eliminado. |
| `proyecto-1.png` | 600 × 420 | PNG / WebP | Mockup de tienda online de flores sobre fondo crema, varias pantallas superpuestas en perspectiva. |
| `proyecto-2.png` | 600 × 520 | PNG / WebP | Mockup de web de agencia creativa en modo oscuro, portátil y móvil sobre fondo gris carbón. |
| `proyecto-3.png` | 600 × 420 | PNG / WebP | Mockup de web de bienestar y yoga, tonos verdes suaves, tres pantallas superpuestas. |
| `avatar-1.png` | 96 × 96 | PNG / JPG | Retrato cuadrado de una persona sonriendo, fondo neutro, plano corto. |
| `avatar-2.png` | 96 × 96 | PNG / JPG | Retrato cuadrado de una persona sonriendo, fondo neutro, plano corto. |

Mientras falten, el CSS pinta un patrón gris a rayas en su lugar para que la
maqueta se vea completa. Los mismos prompts están también como comentarios HTML
justo encima de cada `<img>` en [`../index.html`](../index.html).

## Logo

`logo-devstelar.svg` está reconstruido como vector (fondo transparente, color
`#5B4FE9`). Si tienes el original en PNG/SVG, reemplaza el archivo manteniendo
el nombre y todo seguirá funcionando — también se usa como favicon.
