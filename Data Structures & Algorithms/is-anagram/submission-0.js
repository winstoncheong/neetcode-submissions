class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const charCount = {};
        for (let char of s) {
            charCount[char] = (charCount[char] || 0) + 1;
        }

        const charCount2 = {};
        for (let char of t) {
            charCount2[char] = (charCount2[char] || 0) + 1;
        }

        if (Object.keys(charCount).length !== Object.keys(charCount2).length) {
            return false;
        }

        for (const key in charCount){
            if (charCount[key] !== charCount2[key]){
                return false
            }
        }
        return true;

    }
}
