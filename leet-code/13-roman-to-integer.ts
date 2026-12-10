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
  return NUMBERS[current] < NUMBERS[next];
}

function romanToInt(s: string): number {
  let total = 0;

  for (let i = 0; i < s.length; i++) {
    const current = s[i];
    const next = s[i + 1];
    const currentValue = NUMBERS[current];

    total += canSubtract(current, next) ? -currentValue : currentValue;
  }

  return total;
}

console.assert(romanToInt('III') === 3, 'III debe ser 3');
console.assert(romanToInt('LVIII') === 58, 'LVIII debe ser 58');
console.assert(romanToInt('MCMXCIV') === 1994, 'MCMXCIV debe ser 1994');
