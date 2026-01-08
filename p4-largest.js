// Write a function that takes an array of numbers and returns the largest number.
const arr = [5, 1, 9, 3, 11, 4]

const findLargest = (input) =>{
    let largest = 0;

    for(let i = 0; i < input.length; i++){
        if(input[i] > largest){
            largest = input[i];
        }
    }
    return largest;
}

const output = findLargest(arr);

console.log(output)