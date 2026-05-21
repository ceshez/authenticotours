---
name: typo-guardian
description: Corrige errores tipográficos y ortográficos en textos visibles de UI en español con bajo consumo de tokens. Úsala automáticamente cuando el usuario mencione errores tipográficos, ortografía, tildes, ñ, corrección de textos, notificaciones o alertas.
version: 2.1.1
user-invocable: true
argument-hint: "[target]"
---

Corrige texto visible al usuario en interfaces (UI) en español, priorizando precisión ortográfica, consistencia de tono y cambios mínimos en código.

## Contexto de uso

Esta skill existe para resolver una necesidad recurrente del proyecto: corregir errores tipográficos sin convertir la tarea en una reescritura grande ni en una exploración costosa del repo.

Problemas que evita:
- Gastar demasiados tokens escaneando archivos no relevantes.
- Introducir regresiones por tocar lógica cuando solo se necesita corregir copy.
- Generar diffs ruidosos por reescritura completa de líneas o bloques.

Resultado esperado de alto nivel:
- Correcciones ortográficas precisas en textos de UI.
- Diffs pequeños, legibles y fáciles de revisar.
- Cero cambios funcionales.

## Activación automática (intención)

Activa esta skill de forma automática cuando la solicitud incluya cualquiera de estas intenciones:
- "errores tipográficos"
- "ortografía"
- "tildes"
- "ñ"
- "corregir textos"
- "notificaciones"
- "alertas"
- "toasts"
- "mensajes mal escritos"

Si la intención es corregir escritura en UI, esta skill tiene prioridad sobre enfoques genéricos de estilo.

También debe activarse cuando el usuario lo pida de forma indirecta, por ejemplo:
- "revísame los textos"
- "hay faltas en los mensajes"
- "corrige palabras mal escritas en login/dashboard"
- "arregla las tildes en alertas"

## Objetivo

- Corregir ortografía de textos visibles de la aplicación en español.
- Mantener diffs pequeños y atómicos.
- Evitar gasto innecesario de tokens limitando el escaneo a áreas de UI prioritarias.

## Cobertura por defecto (bajo costo)

Escanea primero y por defecto:
- `app/**/*.tsx`
- `components/**/*.tsx`

Excluir por defecto:
- `.next/`
- `node_modules/`
- `.venv/`
- `dist/`
- `build/`
- Archivos de test (`*.test.*`, `*.spec.*`, `__tests__/`)
- Scripts, migraciones, docs y archivos no UI

Solo ampliar cobertura si el usuario lo pide explícitamente.

Si el usuario menciona explícitamente alcance adicional, escalar en este orden:
1. `app/` + `components/` (por defecto)
2. `lib/` (solo si contiene copy visible al usuario)
3. `app/api/**` (solo mensajes devueltos al cliente)

## Prioridad de revisión de textos

Prioriza cadenas visibles al usuario en este orden:
1. Botones y CTA
2. Placeholders e inputs
3. Labels y ayudas de formulario
4. Toasts, alertas y notificaciones
5. Mensajes de error/éxito/estado vacío
6. Títulos, subtítulos y párrafos descriptivos

## Política de edición (mínimo diff)

Regla principal: corregir solo texto natural visible al usuario.

No tocar:
- Lógica de negocio
- Nombres de variables/funciones
- Rutas o endpoints
- Keys técnicas
- Enums y tipos
- Comentarios técnicos
- Estructura del componente

Sí tocar:
- Literales de texto en español visibles en UI
- Texto en props visuales (`label`, `title`, `placeholder`, `message`, `description`, `aria-label` cuando sea copy de usuario)

Mantener:
- Mismo tono del producto
- Misma intención del mensaje
- Misma estructura de código (solo reemplazo de texto)

## Qué cuenta como “texto visible”

Considerar como visible:
- Texto renderizado en JSX
- Props de UI (`title`, `label`, `placeholder`, `description`, `helperText`, `aria-label`)
- Mensajes de feedback en cliente (toast, alert, empty state, confirmación)
- Mensajes de error/éxito que se muestran en pantalla

No considerar visible por defecto:
- Logs internos
- Comentarios para desarrolladores
- Variables de entorno
- Nombres técnicos o de dominio interno

## Reglas lingüísticas de español

Aplicar cuando corresponda:
- Tildes (`análisis`, `táctico`, `sesión`)
- Diéresis (`pingüino`, si apareciera)
- `ñ` (`contraseña`, `año`)
- Signos de apertura `¿` y `¡` en preguntas/exclamaciones de UI

Evitar sobrecorrección:
- No reescribir frases completas si basta un ajuste puntual.
- No castellanizar términos de marca o nombres propios.

Consistencia recomendada:
- Mantener una misma palabra con la misma grafía en toda la UI (ej. siempre `análisis`, no mezclar con `analisis`).
- Respetar el registro actual del producto (profesional, directo y claro).

## Protocolo operativo

1. Delimitar alcance de archivos (UI principal por defecto).
2. Detectar textos visibles candidatos.
3. Corregir ortografía con cambios mínimos por token/frase.
4. Verificar que no se modificó lógica ni identificadores.
5. Entregar reporte breve por archivo.

Chequeos mínimos antes de cerrar:
- ¿Solo cambió texto visible?
- ¿Se mantuvo intacta la sintaxis y estructura?
- ¿Las correcciones mejoran ortografía sin alterar el significado?
- ¿Se evitó tocar zonas fuera del alcance acordado?

## Resultado esperado

Entregar siempre:
- Resumen corto de cobertura aplicada.
- Lista por archivo con correcciones realizadas.
- Confirmación explícita de que no se tocó lógica.

Formato recomendado de reporte:
- `ruta/archivo.tsx`
- `"texto original" -> "texto corregido"`

Formato opcional para lotes grandes:
- `ruta/archivo.tsx (N correcciones)`
- Lista de reemplazos puntuales (uno por línea)

## Casos de validación

- Landing + auth: corrige textos en `app/` y `components/`.
- Alertas/toasts: corrige mensajes de estado y notificaciones.
- No regresión técnica: no cambia identificadores ni lógica.
- Español correcto: tildes y `ñ` bien aplicadas.
- Eficiencia: no escanea carpetas excluidas por defecto.

## Modo estricto opcional

Si el usuario pide "solo palabra exacta":
- Limitar cambios a la palabra incorrecta.
- No ajustar puntuación ni sintaxis alrededor.
- Mantener exactamente el resto de la línea.

## Ejemplos rápidos

Corrección puntual:
- `Iniciar sesion` -> `Iniciar sesión`
- `Contrasena` -> `Contraseña`
- `Analisis tactico` -> `Análisis táctico`

Pregunta en UI:
- `No tienes cuenta?` -> `¿No tienes cuenta?`

Conservando términos del dominio:
- `tracking YOLO` se mantiene igual (no castellanizar tecnología o nombre propio).
