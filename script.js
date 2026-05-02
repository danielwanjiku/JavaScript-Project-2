// 1.STRING MANIPULATION 
//Reverse a String: Write a function that reverses a given string.
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello")); // "olleh"

//Count Characters: Create a function that counts the number of characters in a string.
function countCharacters(str) {
  return str.length;
}
console.log(countCharacters("hello")); // 5

//Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeWords(str) {
  return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
console.log(capitalizeWords("hello world")); // "Hello World"


// 2.ARRAY FUNCTIONS 
//Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
function findMaximum(arr) {
  return Math.max(...arr);
}
console.log(findMaximum([3, 7, 1, 9])); // 9

function findMinimum(arr) {
  return Math.min(...arr);
}
console.log(findMinimum([3, 7, 1, 9])); // 1

//Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumArray(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}
console.log(sumArray([1, 2, 3, 4])); // 10

//Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArray(arr, condition) {
  return arr.filter(condition);
}
console.log(filterArray([1, 2, 3, 4, 5], n => n > 3)); // [4, 5]


// 3.MATHEMATICAL FUNCTIONS 
//Factorial: Write a function to calculate the factorial of a given number.
function factorial(n) {
  if (n === 0) return 1;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5)); // 120

//Prime Number Check: Create a function to check if a number is prime or not.
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7)); // true


