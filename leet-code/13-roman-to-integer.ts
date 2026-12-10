// https://leetcode.com/problems/roman-to-integer/description/

const NUMBERS: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

function canSubtract(current: string, next: string): boolean {
  switch (true) {
    case current === 'I' && next === 'V':
    case current === 'I' && next === 'X':
    case current === 'X' && next === 'L':
    case current === 'X' && next === 'C':
    case current === 'C' && next === 'D':
    case current === 'C' && next === 'M':
      return true;

    default:
      return false;
  }
}

function romanToInt(s: string): number {
  let counter: number = 0;

  const letters = s.split('');

  for (let i = 0; i < letters.length; i++) {
    const current = letters[i];
    const next = letters[i + 1];

    if (!canSubtract(current, next)) {
      counter += NUMBERS[current];
      continue;
    }

    const subtotal = NUMBERS[next] - NUMBERS[current];
    counter += subtotal;
    i++;
  }

  return counter;
}

console.assert(romanToInt('III') === 3, 'III debe ser 3');
console.assert(romanToInt('LVIII') === 58, 'LVIII debe ser 58');
console.assert(romanToInt('MCMXCIV') === 1994, 'MCMXCIV debe ser 1994');
