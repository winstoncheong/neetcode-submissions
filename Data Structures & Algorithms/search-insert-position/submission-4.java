class Solution {
    public int searchInsert(int[] nums, int target) {
        int lo = 0;
        int hi = nums.length-1;
        int mid = (lo + hi) / 2;
        while (lo <= hi) {
            mid = (lo + hi) / 2;
            
            if (nums[mid] == target) 
                return mid;
            else if (nums[mid] < target) 
                lo = mid + 1;
            else 
                hi = mid - 1;
        }
        // didn't find
        return lo;
    }
}