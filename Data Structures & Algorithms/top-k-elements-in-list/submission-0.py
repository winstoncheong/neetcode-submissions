class Solution:

    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        from collections import defaultdict
        count = defaultdict(int)

        for i in nums:
            count[i] = count[i]+1

        sorted_count = sorted(count.items(), key=lambda p: -p[1])
        return list(map(lambda p: p[0], sorted_count[:k]))
        
       
        


        