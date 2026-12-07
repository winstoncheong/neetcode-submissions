class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let li = 0, hi=numbers.length-1;
        while (li < hi){
            let sum = numbers[li] + numbers[hi] 
            if (sum == target){
                return [li+1, hi+1]
            } else if (sum < target){
                li++
            } else {
                hi--
            }
        }
        // should not reach here
    }
}
