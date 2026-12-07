class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = s.replace(/[^\w]/g,'').toLocaleLowerCase()
        console.log(s)
        let startI = 0;
        let endI = s.length - 1
        while (startI < endI) {
            if (s.charAt(startI) != s.charAt(endI)) {
                return false;
            }
            startI++
            endI--
        }
        return true;
    }
}
