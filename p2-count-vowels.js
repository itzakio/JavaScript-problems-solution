// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
const text = "programming";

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

const output = countVowels(text);

console.log(output)