# Zoco Rumbo

Guía de Bariloche, Mendoza, Ushuaia, Salta, Puerto Iguazú y El Calafate con búsqueda de alojamientos y reservas simuladas en pesos argentinos. Aplicación local en React, TypeScript y Vite.

## Ejecutar

Con Node.js 24 y npm instalados, abrí una terminal en esta carpeta.

```sh
npm ci
npm run dev
```

Abrí la dirección local que imprime Vite. En Windows también podés ejecutar los comandos con `npm.cmd`.

| Comando | Acción |
| --- | --- |
| `npm test` | Ejecuta Vitest y las pruebas de interfaz con React Testing Library. |
| `npm run build` | Verifica TypeScript y genera el sitio estático en `dist/`. |
| `npm run preview` | Sirve la última compilación de producción en el equipo. |

## Probar el recorrido

Elegí Bariloche, fechas futuras y dos huéspedes. Abrí Refugio Arrayanes, revisá el precio por noche, completá los datos y confirmá. En Mis viajes se guarda el identificador, el titular, el total y las fechas. Volvé a buscar la misma habitación en fechas superpuestas para comprobar la disponibilidad. La salida de un huésped puede coincidir con la entrada del siguiente.

En la guía podés guardar destinos y lugares, consultar Wikidata y continuar hacia los alojamientos. Los corazones de las tarjetas permiten guardar o quitar elementos. El navegador conserva favoritos y reservas bajo la clave `zoco-rumbo:v1`. Para reproducir una demostración desde cero, usá un perfil de navegador nuevo.

## Datos y decisiones

- El catálogo, las tarifas por noche, las opiniones y las habitaciones son simulados. Cada ficha representa una unidad reservable. El total se calcula en ARS multiplicando la tarifa por las noches de calendario. La confirmación conserva una copia del precio y el nombre. El correo se usa para revisar el formulario y no se persiste.
- React Router mantiene búsqueda, fechas, filtros y orden en la URL. Los datos de sesión se guardan en el navegador y se actualizan entre pestañas del mismo origen. Los enlaces a búsquedas funcionan al abrirlos directamente en el servidor de desarrollo.
- La guía consulta la Action API de Wikidata mediante `fetch` en `https://www.wikidata.org/w/api.php`. Usa `action=wbgetentities`, el identificador estable de cada destino, idioma español y la descripción del destino. Muestra la atribución y ofrece reintentar ante problemas de conexión. El catálogo y el flujo de reserva se sirven localmente. [Documentación de acceso a Wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)
- La ejecución no requiere claves ni variables de entorno. Rollup utiliza su distribución WebAssembly para mantener compatibilidad con equipos Windows que restringen módulos nativos.
- Se usa Montserrat local y el recorte original de la palabra ZOCO del PDF. La paleta y los radios siguen el sistema de diseño aportado. Las fotos y los videos se incluyen con sus fuentes y licencias. [Fotos](public/fotos/creditos.txt) · [Videos](public/videos/fuentes.txt).

## Organización

`src/catalog.ts` contiene el catálogo. `src/travel.ts` reúne las reglas de fechas, filtros y disponibilidad. `src/storage.ts` gestiona la persistencia. Las pantallas están en `Explore.tsx` y `Reservations.tsx`, y los componentes comunes en `components.tsx`.
