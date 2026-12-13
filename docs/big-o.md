---
tags: [concepto, algoritmos, complejidad]
---

# Big-O (tiempo y espacio)

Mide cómo escala el costo de un algoritmo en el **peor caso** cuando crece el tamaño del input `n`, ignorando constantes y términos menores (`O(2n + 5)` → `O(n)`).

## Tiempo (*Time Complexity*)

Mide cómo crece la cantidad de **operaciones** respecto a `n`.

- **O(1) — Constante:** acceso a arreglo por índice (`arr[i]`), lectura/escritura en hash map (`map[key]`), `push` / `pop` al final de un arreglo.
- **O(log n) — Logarítmica:** el problema se parte a la mitad en cada paso (ej. *binary search*).
- **O(n) — Lineal:** un recorrido completo sobre el input donde cada paso cuesta `O(1)`.
- **O(n log n):** ordenamientos eficientes (`Array.prototype.sort`).
- **O(n²) — Cuadrática:** loops anidados sobre `n`, o una búsqueda lineal (`includes`, `indexOf`) dentro de un `for` sobre `n`.

## Espacio (*Space Complexity*)

Mide cuánta **memoria extra** (*auxiliary space*) reserva tu algoritmo en RAM mientras corre, sin contar el input recibido.

Para calcularlo, revisa cada variable o estructura que creas y pregúntate: *"si `n` pasa de `10` a `10_000_000`, ¿cuánto crece esto en el peor caso?"*

- **O(1) — Espacio constante:** variables escalares (`let total = 0`, `let i = 0`) y diccionarios de tamaño fijo que no dependen de `n`.
- **O(log n):** marcos de recursión en algoritmos que parten el input a la mitad en cada llamada.
- **O(n) — Espacio lineal:** arreglos, sets, hash maps o strings nuevos cuyo tamaño máximo crece proporcionalmente a `n`.
- **O(n²):** matrices `n × n`.

### Costos ocultos en JavaScript / TypeScript

Operaciones que parecen simples pero agregan tiempo o espacio extra:

- `arr.slice()`, spread `[...arr]` o copiar strings dentro de un loop → reservan memoria y recorren elementos.
- `arr.includes()`, `arr.indexOf()`, `arr.shift()`, `arr.unshift()` dentro de un `for` → convierten un loop `O(n)` en `O(n²)`.

## Ejemplos en el repo

- [13-roman-to-integer.ts](../leet-code/13-roman-to-integer.ts) — **O(n) tiempo / O(1) espacio:** recorre `s` una vez; `NUMBERS` tiene 7 claves fijas y `total` es un número, así que la memoria extra no depende de `s.length`.
- [20-valid-parentheses.ts](../leet-code/20-valid-parentheses.ts) — **O(n) tiempo / O(n) espacio:** recorre `s` una vez con operaciones `O(1)` por paso, pero `pattern` puede guardar hasta `n` elementos en el peor caso (ej. `'(((((((('`).

## Relacionados

- [Índice de conceptos](./README.md)
