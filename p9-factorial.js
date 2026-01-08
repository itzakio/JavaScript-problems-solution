//Write a function that calculates the factorial of a number using a loop.
const number =  5;

const factorial = (num) => {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}


console.log(factorial(number))