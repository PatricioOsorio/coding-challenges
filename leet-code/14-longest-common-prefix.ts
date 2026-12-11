// https://leetcode.com/problems/longest-common-prefix/description/

function longestCommonPrefix(strs: string[]): string {
  let pattern: string[] = [];
  let letterToMatch: string;

  const longitudes = strs.map((s) => s.length);
  const min = Math.min(...longitudes);

  for (let i = 0; i < min; i++) {
    letterToMatch = strs[0][i];

    for (let j = 0; j < strs.length; j++) {
      const word = strs[j];
      const letter = word[i];

      if (letterToMatch !== letter) return pattern.join('');
    }
    pattern.push(letterToMatch);
  }

  return pattern.join('');
}

console.assert(
  longestCommonPrefix(['flower', 'flow', 'flight']) === 'fl',
  '["flower","flow","flight"] debe ser "fl"'
);
console.assert(
  longestCommonPrefix(['dog', 'racecar', 'car']) === '',
  '[["dog","racecar","car"] debe ser ""'
);
