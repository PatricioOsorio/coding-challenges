// https://leetcode.com/problems/two-sum/description/

function twoSum(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; ++i) {
    for (let j = i + 1; j < nums.length; ++j) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}

console.assert(
  JSON.stringify(twoSum([2, 7, 11, 15], 9)) === '[0,1]',
  '[2, 7, 11, 15] debe ser [0,1]'
);
console.assert(JSON.stringify(twoSum([3, 2, 4], 6)) === '[1,2]', '[3, 2, 4] Debe ser [1,2]');
console.assert(JSON.stringify(twoSum([3, 3], 6)) === '[0,1]', '[3, 3] debe ser [0,1]');
console.assert(
  JSON.stringify(twoSum([-3, 4, 3, 90], 0)) === '[0,2]',
  '[-3, 4, 3, 90] debe ser [0,2]'
);
