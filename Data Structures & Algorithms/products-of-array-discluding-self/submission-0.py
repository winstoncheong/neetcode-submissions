class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        vals = [1]*len(nums)

        for i in range(len(nums)):
            for j in range(len(vals)):
                if i == j:
                    continue
                vals[j] *= nums[i]
    
        return vals