# nosfalta1

App para **reservar canchas de fútbol 5 y 7 y armar partidos** con amigos en el AMBA (Área Metropolitana de Buenos Aires). iOS, Android y web desde un solo código.

## Stack

- [Expo](https://expo.dev) SDK 57 + Expo Router + TypeScript
- [Supabase](https://supabase.com) (Postgres, Auth, Realtime, Storage)
- Mercado Pago para pagos (en desarrollo)

## Empezar

Requiere Node 20 o 22 (LTS).

```bash
npm install
cp .env.example .env   # completar credenciales de Supabase
npm start              # abrir con Expo Go (QR) o en emulador
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm run android` / `ios` / `web` | Abrir en una plataforma |
| `npm run lint` | ESLint |
| `npm run typecheck` | Chequeo de tipos |

## Estructura

```
src/
├── app/
│   ├── index.tsx        # Entrada (login) con carrusel
│   └── (tabs)/          # Inicio, Buscar, Partidos, Reservas, Perfil
├── components/
├── constants/theme.ts   # Paleta, tipografías, espaciado
└── lib/supabase.ts      # Cliente de Supabase
```

Más detalle técnico y roadmap en [CLAUDE.md](CLAUDE.md).

## Licencias de assets

Las fuentes y fotos de `assets/` y `design-assets/` son de terceros y se usan solo como referencia de diseño. **Seanor** es una versión de uso personal: hay que comprar la licencia comercial ([typebae.com](https://typebae.com/product/seanor)) antes de publicar la app. Las fotos deben reemplazarse por imágenes propias o con licencia.

© nosfalta1. Todos los derechos reservados.
