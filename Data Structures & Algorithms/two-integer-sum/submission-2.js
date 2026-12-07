class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const vals = new Map();

        // populate map
        for (let i=0; i< nums.length; i++){
            vals.set(nums[i], i);
        }

        // console.log(vals);


        for (let i = 0; i < nums.length; i++){
            let diff = target - nums[i];
            // console.log('trying to find', diff)
            if (vals.has(diff)){
                if (i == vals.get(diff)){ // skip, both indices same
                    continue;
                } 

                // console.log('found value', nums[i], diff)
                return [i, vals.get(diff)]
            } else {
                // console.log('did not find')
            }
        }
    }
}
