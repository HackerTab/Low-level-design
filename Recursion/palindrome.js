/**
 * Checks if a word is a palindrome using recursion.
 * @param {string} word
 * @returns {boolean}
 */

function isPalindrome(word) {
  // Base case: empty or single-character string is a palindrome
  if (word.length <= 1) {
    return true;
  }

  // Compare first and last characters
  if (word[0] !== word[word.length - 1]) {
    return false;
  }

  // Recurse on the inner substring
  return isPalindrome(word.slice(1, -1));
}

// Examples
console.log(isPalindrome(""));       // true
console.log(isPalindrome("a"));      // true
console.log(isPalindrome("gag"));    // true
console.log(isPalindrome("kayak"));  // true
console.log(isPalindrome("php"));    // true
console.log(isPalindrome("radar"));  // true
console.log(isPalindrome("hello"));  // false