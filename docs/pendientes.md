# Pendientes

## Catálogos que hoy están en el cliente

Distritos, oficios y opciones del formulario de publicar trabajo están escritos en la app. Tienen que vivir en la base de datos y llegar por el API. La pantalla solo los muestra.

Hoy están en:

- `src/shared/constants/districts.ts`: distritos de Lima y Callao del registro.
- `src/shared/constants/trades.ts`: categorías del inicio (oficio, ícono y color).
- `src/features/jobs/utils/createJobSchema.ts`: categorías, especialidades, cantidad de trabajadores, distritos y duración del formulario de publicar. Repite oficios y distritos con otra lista.
- `src/features/jobs/screens/NearbyOpportunitiesScreen.tsx`: el filtro «Gasfitería» también está fijo.

Cuando el API los publique, el cliente deja de declarar esas listas y las pide al servidor.
