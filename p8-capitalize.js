//Write a function that capitalizes the first letter of each word in a string.
 
const text = "hello world"

const capitalizeWords = (str) => {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}


console.log(capitalizeWords(text));

