class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a,b) => a-b)
        const res = []

        for (let i = 0; i < nums.length; i++){
            if (nums[i] > 0) break; // keep nums[i] nonpositive
            if (i > 0 && nums[i] === nums[i-1]) {continue} // increment until at first non-same 

            // use two pointer on the other two values to find a triple that works
            let l = i+1;
            let r = nums.length - 1;
            while (l < r){
                const sum = nums[i] + nums[l] + nums[r];
                if (sum > 0) {r--}
                else if (sum < 0) {l++}
                else { // found triple
                    res.push([nums[i], nums[l], nums[r]])
                    l++
                    r--
                    // ensure not the same triple is found again
                    while (l < r && nums[l] === nums[l-1]) { l++ }
                } 
            }
        }
        return res
    }
}