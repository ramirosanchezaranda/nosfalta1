# nosfalta1

App móvil (iOS + Android + web) para **reservar canchas de fútbol 5 y 7 y armar partidos** con amigos, enfocada en el **AMBA** (Área Metropolitana de Buenos Aires). Pagos con Mercado Pago.

## Stack

- **Expo SDK 57** + **Expo Router** (rutas por archivo en `src/app`) + TypeScript.
- **Supabase** (Postgres + Auth + Realtime + Storage) — cliente en `src/lib/supabase.ts`.
- **Mercado Pago** (Checkout Pro + webhooks vía Edge Functions) — pendiente Fase 1.

## Estructura de rutas

- `src/app/index.tsx` — **Entrada** (login) con carrusel de imágenes cross-fade (`expo-image`). Es la ruta `/`.
- `src/app/(tabs)/_layout.tsx` — navegador de tabs.
- `src/app/(tabs)/{inicio,buscar,partidos,reservas,perfil}.tsx` — las 5 pantallas principales.
- Entrar a la app: los botones de Entrada hacen `router.replace('/inicio')` (auth real pendiente).

## Diseño

- Dark-first. Tokens de color y tipografía en `src/constants/theme.ts` (`Palette`, `Colors`, `Fonts`, `Spacing`, `Radius`).
- Tipografías (en `assets/fonts`, cargadas en `src/app/_layout.tsx`):
  - **Seanor** (`Fonts.display`) — marca y títulos. ⚠️ No tiene acentos ni ñ → usar solo en textos sin acentos. Licencia **solo uso personal**: comprar licencia comercial antes de publicar.
  - **Larke Neue** (`Fonts.body` / `bodyBold` / `bodyThin`) — interfaz y cuerpo, soporta español completo.
- Referencias de diseño (mockups, fuentes originales, fotos) en `design-assets/`.

## Comandos

```bash
npm start          # dev server (Expo)
npm run android    # abrir en Android
npm run ios        # abrir en iOS (requiere macOS)
npm run web        # abrir en web
npx tsc --noEmit   # typecheck
npx expo export -p web   # smoke test de bundling
```

## Configuración

- Credenciales de Supabase en `.env` (ver `.env.example`): `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`. `.env` está en `.gitignore`.
- Node LTS recomendado (20/22); v23 anda pero no es LTS.

## Roadmap

- **Fase 0 (hecho):** scaffold Expo, tema oscuro + fuentes, tabs en español, Entrada con carrusel, cliente Supabase.
- **Fase 1:** reserva de canchas + pago Mercado Pago, esquema SQL con RLS, pantallas Buscar/Detalle/Pago/Reservas.
- **Fase 2:** armar partido, sumarse, división de costo, realtime, notificaciones.
- **Fase 3:** panel de complejos, estadísticas.
