# Memoria del tutor

## Perfil

- **Rol y experiencia:** ~2.5 años como UX Frontend Developer; Ingeniería en Desarrollo y Gestión de Software (~3 años egresado).
- **Stack actual y base:** TypeScript/JS, React, Angular, TanStack Query, Zustand, MFEs, Tailwind, Node.js; base previa en C#/.NET Core y SQL Server.
- **Fortalezas:** SOLID, Clean Code, Clean Architecture y patrones de diseño en frontend (no necesita guía básica de TS o estilo).
- **Foco en este repo:** recuperar fluidez en lógica algorítmica, sintaxis, estructuras de datos, invariantes de loops, casos borde y Big-O tras delegar decisiones en IA/autocompletado; práctica a su ritmo para recuperar criterio (el *porqué* y *cómo*).

## Debilidades

| Debilidad | Vista en | Estado |
|---|---|---|
| Búsqueda lineal repetida dentro de un loop (trabajo repetido) | 01-two-sum | abierta |
| Verifica con `console.log` sin comparar contra el valor esperado | 01-two-sum | cerrada |
| Enumera a mano casos que se pueden derivar de los datos (regla duplicada) | 13-roman-to-integer | abierta |
| No había visto Big-O; aprender a calcular tiempo y espacio | 13-roman-to-integer | abierta |
| El código no sigue el plan escrito (orden de loops, valor fijo en vez de uno por posición) | 14-longest-common-prefix | cerrada |
| Tratar `i === 0` / *lookahead* como caso especial en vez de regla uniforme por iteración, y omitir casos borde al salir del loop | 20-valid-parentheses | abierta |

## Revisados

| Fecha | Ejercicio | Patrón | Tiempo / Espacio | Repasar | Nota |
|---|---|---|---|---|---|
| 2026-12-10 | 01-two-sum | hash map (pendiente de aplicar) | O(n²) / O(1) (falta que lo explique) | sí | - |
| 2026-12-10 | 13-roman-to-integer | string scan con lookahead + lookup table | O(n) / O(1) (necesitó guía para espacio) | no | - |
| 2026-12-11 | 14-longest-common-prefix | recorrido por columnas (vertical scan), early return | pendiente de que lo explique | sí | - |
| 2026-12-12 | 20-valid-parentheses | stack + lookup table | O(n) / O(n) (necesitó guía para espacio) | no | Atoro: `i === 0`/lookahead y `!!pattern`; clave: regla uniforme apertura/cierre + `pattern.length === 0`; pulir casos borde y Big-O espacio |
