// https://leetcode.com/problems/valid-parentheses/

const OPERATORS: Record<string, string> = {
  '(': ')',
  '{': '}',
  '[': ']',
};

function isValid(s: string): boolean {
  const pattern: string[] = [];

  if (s.length % 2 !== 0) return false;

  for (let i = 0; i < s.length; i++) {
    const current = s[i];
    const expected = OPERATORS[current];

    if (expected) {
      pattern.push(expected);
      continue;
    }
    if (current === pattern.at(-1)) {
      pattern.pop();
      continue;
    }
    return false;
  }
  return pattern.length === 0;
}

console.assert(isValid('()') === true, '() debe ser true');
console.assert(isValid('()[]{}') === true, '()[]{} debe ser true');
console.assert(isValid('(]') === false, '(] debe ser false');
console.assert(isValid('([)]') === false, '([)] debe ser false');
console.assert(isValid('()[{]}') === false, '()[{]} debe ser false');

/*
  Logic

  "()[{]}" debe ser false

  recorro la longitud del string

  0 - en posicion 0 hay '(' guardo ')' para buscarlo; itero
  1 - busco en posicion la posicion actual '1' el cierre de ')', y posicion 1 tiene cierre ')' y lo quito de pattern; itero
  2 - en posicion 2 hay '[' guardo ']' para buscarlo; itero
  3 - busco en posicion 3 el cierre de ']', y posicion 3 tiene '{' entonces guardo '}' en el patron a buscar; itero
  4 - busco en posicion 4 el cierre de '{', y posicion 4 tiene ']' entonces retorno false, porque ya rompio el orden de cerrar.

*/
