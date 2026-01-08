//1 Write a function that takes a string and returns it reversed.
const text1 = "hello";

const reverse = (input) =>{
    let reverse = "";

    for(let i = 0; i < input.length; i++){
        reverse = input[i] + reverse;
    }
    return reverse;
}

const output1 = reverse(text1);

console.log(output1)


//2 Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
const text2 = "programming";

const countVowels = (input) =>{
    const lowercaseInput = input.toLowerCase()
    let count = 0;

    for(let i = 0; i < lowercaseInput.length; i++){

        let letter = lowercaseInput[i];

        if(letter === "a"){
            count++;
        }else if(letter === "e"){
            count++;
        }else if(letter === "i"){
            count++;
        }else if(letter === "o"){
            count++;
        }else if(letter === "u"){
            count++;
        }else{
            continue
        }
        
    }
    return count;
}

const output2 = countVowels(text2);

console.log(output2)


//3 Write a function that checks if a string is a palindrome (reads the same forward and backward).

const isPalindrome = (str) => {
  const reversed = str.split("").reverse().join("");
  const output = str === reversed;
  return output;
};


console.log(isPalindrome("madam"));


//4 Write a function that takes an array of numbers and returns the largest number.
const arr4 = [5, 1, 9, 3, 11, 4]

const findLargest = (input) =>{
    let largest = 0;

    for(let i = 0; i < input.length; i++){
        if(input[i] > largest){
            largest = input[i];
        }
    }
    return largest;
}

const output4 = findLargest(arr4);

console.log(output4)


//5 Write a function that removes all duplicate numbers from an array.

const arr5 = [1, 2, 2, 3, 4, 4];

const removeDuplicates = (arr) => {
  const unique = [];

  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }

  return unique;
}

console.log(removeDuplicates(arr5))


//6 Write a function that returns the sum of all numbers in an array.
const arr6 = [1, 2, 3, 4]

const sum = (input) =>{
    let total = 0;

    for(let i = 0; i < input.length; i++){
        total = total + input[i]
    }
    return total;
}

const output6 = sum(arr6);

console.log(output6)


//7 Write a function that returns all even numbers from a given array.
const arr7 = [1, 2, 3, 4, 5, 6, 7, 8, 9]

const findEvenNumbers = (arr) => {
  let evens = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }

  return evens;
}

const output7 = findEvenNumbers(arr7);

console.log(output7)


//8 Write a function that capitalizes the first letter of each word in a string.
 
const text8 = "hello world"

const capitalizeWords = (str) => {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}


console.log(capitalizeWords(text8));


//9 Write a function that calculates the factorial of a number using a loop.
const number =  5;

const factorial = (num) => {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}


console.log(factorial(number))


//10 Write a function that prints numbers from 1 to 20.
const numbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

const pingPong = (arr) => {
  const outputArr = [];
  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];

    if (num % 3 === 0 && num % 5 === 0) {
      outputArr.push("PingPong");
    } else if (num % 3 === 0) {
      outputArr.push("Ping");
    } else if (num % 5 === 0) {
      outputArr.push("Pong");
    } else {
      outputArr.push(num);
    }
  }
  return outputArr.join(", ");
};

console.log(pingPong(numbers));
