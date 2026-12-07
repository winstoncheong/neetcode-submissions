class Solution {
    public int searchInsert(int[] nums, int target) {
        
        if (target > nums[nums.length-1]) // off right
            return nums.length;
        if (target < nums[0])
            return 0;

        int lo = 0;
        int hi = nums.length-1;
        int mid = (lo + hi) / 2;
        while (hi < nums.length && lo <= hi) {
            mid = (lo + hi) / 2;
            System.out.println(lo + " " + mid + " " + hi);
            if (nums[mid] == target) 
                return mid;
            else if (nums[mid] < target) 
                lo = mid + 1;
            else 
                hi = mid - 1;
        }
        // didn't find

        if (nums[mid] < target)
            return mid + 1;
        else
            return mid ;
    }
}