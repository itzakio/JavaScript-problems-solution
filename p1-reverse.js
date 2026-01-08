// Write a function that takes a string and returns it reversed.
const text = "hello";

const reverse = (input) =>{
    let reverse = "";

    for(let i = 0; i < input.length; i++){
        reverse = input[i] + reverse;
    }
    return reverse;
}

const output = reverse(text);

console.log(output)