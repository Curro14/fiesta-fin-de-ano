# 🎉 Fiesta de Fin de Año — inscripciones, bebidas y lista de la puerta

## Cómo funciona

1. **El invitado** entra en la web y pone solo su nombre y teléfono.
2. Le sale una página con los Bizums de los organizadores y el importe (30 €). Pone su nombre en el concepto; si van en grupo, un solo Bizum para todos con los nombres (o por WhatsApp).
3. El organizador que lo recibe entra al **panel** (`/admin`) y pulsa **Marcar pagado y enviar formulario**: se abre WhatsApp con el mensaje ya escrito («hemos recibido tu pago, entra aquí y dinos qué vas a beber» + enlace). Solo hay que darle a Enviar.
4. En ese enlace elige su bebida y, al enviarlo, le aparece la confirmación de que todo ha salido bien. La cerveza va sola: al marcarla no se elige refresco (`sinRefresco` en config.js).

Las personas que se apuntaron antes de este cambio ya eligieron bebida al inscribirse: con ellas el botón sigue siendo **Marcar pagado y enviar entrada**, como antes.
5. **En la puerta**, no hay QR: el portero tiene una lista con los nombres. Sale en `/puerta` (con la contraseña del panel), por orden alfabético y lista para imprimir. Solo aparecen los pagados y los que vienen gratis.

El panel también te calcula la **lista de la compra** (botellas, refrescos, hielo y vasos) y te deja exportar los invitados a Excel.

## Páginas

| Página | Para quién |
|---|---|
| `/` | Formulario de inscripción (el enlace que compartes) |
| `/entrada/…` | Página personal de cada invitado con su pago y su confirmación |
| `/admin` | Tu panel: pagos, invitados, lista de la compra |
| `/puerta` | Lista de nombres para el portero, para imprimir |

## Personalizar

Edita [config.js](config.js): nombre de la fiesta, fecha, lugar, precio, los Bizums de los organizadores, las bebidas y refrescos que se pueden elegir.

## Probarla en tu Mac

```bash
npm install
```

```bash
ADMIN_PASSWORD=mi-clave npm start
```

Abre http://localhost:3000. La contraseña por defecto del panel es `cambiame` si no pones ninguna.

## Ponerla en internet (Railway, ~5 €/mes o gratis con el crédito de prueba)

Los datos se guardan en un fichero, así que el servidor necesita un **disco persistente** (si no, se borran las inscripciones al reiniciar). Railway lo tiene y es fácil:

1. Sube esta carpeta a un repositorio de GitHub (privado vale).
2. En [railway.com](https://railway.com) → **New Project → Deploy from GitHub repo** → elige el repositorio.
3. En el servicio → **Variables**, añade las de [.env.example](.env.example) (sobre todo `ADMIN_PASSWORD`, `PRECIO` y `DATA_DIR=/data`).
4. **Settings → Volumes → Add volume** con ruta de montaje `/data`.
5. **Settings → Networking → Generate domain**. Ese es el enlace que mandas al grupo.

Alternativas: Render (con disco de pago) o Fly.io (con volumen).

## Consejos para el día

- Imprime la lista de `/puerta` lo más tarde posible: quien pague después no sale en el papel.
- Exporta el CSV de vez en cuando como copia de seguridad.

## Despliegue automático (GitHub → Cloudflare)

El código está en el repositorio privado de GitHub `Curro14/fiesta-fin-de-ano`, conectado al Worker `fiesta-fin-de-ano` de Cloudflare.
Cada cambio que se sube a la rama `main` se publica solo en la web, en uno o dos minutos (`npx wrangler deploy`).
Se puede seguir cada despliegue en Cloudflare → Workers & Pages → fiesta-fin-de-ano → Deployments.
La contraseña del panel (`ADMIN_PASSWORD`) y `SESSION_SECRET` están guardadas como secretos en Cloudflare y no cambian al desplegar.
