// Write a function that checks if a string is a palindrome (reads the same forward and backward).

const isPalindrome = (str) => {
  const reversed = str.split("").reverse().join("");
  const output = str === reversed;
  return output;
};


console.log(isPalindrome("madam"));