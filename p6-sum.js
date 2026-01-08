// Write a function that returns the sum of all numbers in an array.
const arr = [1, 2, 3, 4]

const sum = (input) =>{
    let total = 0;

    for(let i = 0; i < input.length; i++){
        total = total + input[i]
    }
    return total;
}

const output = sum(arr);

console.log(output)