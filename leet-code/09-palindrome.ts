// https://leetcode.com/problems/palindrome-number/description/

function isPalindrome(x: number): boolean {
  if (x < 0) return false;

  const numbers: string[] = String(x).split('');
  const numbersReverse: string[] = structuredClone(numbers).reverse();

  for (let i = 0; i < numbers.length; i++) {
    if (numbersReverse[i] != numbers[i]) return false;
  }
  return true;
}

console.assert(isPalindrome(121) === true, '121 debe ser true');
console.assert(isPalindrome(-121) === false, '-121 debe ser false');
console.assert(isPalindrome(10) === false, '10 debe ser false');
console.assert(isPalindrome(123456) === false, '123456 debe ser false');
