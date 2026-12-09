function isPalindrome(x: number): boolean {
  if (x < 0) return false;

  const numbers: string[] = String(x).split('');
  const numbersReverse: string[] = structuredClone(numbers).reverse();

  for (let i = 0; i < numbers.length; i++) {
    if (numbersReverse[i] != numbers[i]) return false;
  }
  return true;
}

console.log(isPalindrome(121));
console.log(isPalindrome(-121));
console.log(isPalindrome(10));
console.log(isPalindrome(123456));
