// You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution, and you may not use the same element twice.

// You can return the answer in any order.

 

// Example 1:

// Input:
// const nums: number[] = [2, 7, 11, 15];
// const target: number = 9;


// Output: [0,1]

// Explanation:

// The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.

// Example 2:

// Input:
// const nums: number[] = [3, 2, 4];
// const target: number = 6;


// Output: [1,2]

// Explanation:

// The sum of nums[1] and nums[2] is 2 + 4 = 6, which equals the target. Therefore, the indices [1, 2] are returned.

// Example 3:

// Input:
// const nums: number[] = [3, 3];
// const target: number = 6;


// Output: [0,1]

// Explanation:

// The sum of nums[0] and nums[1] is 3 + 3 = 6, which equals the target. Therefore, the indices [0, 1] are returned.

 

// Constraints:

// 2 <= nums.length <= 104
// -109 <= nums[i] <= 109
// -109 <= target <= 109
// Only one valid answer exists.
 

// Follow-up: Can you come up with an algorithm that is less than O(n2) time complexity?

function twoSum(nums: number[], target: number): number[] {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i]! + nums[j]! === target) {
                return [i, j];
                
            }
            
        }
    }
   
    return[];
};

console.log(twoSum([2,4,5,6,7], 9))