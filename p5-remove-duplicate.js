// Write a function that removes all duplicate numbers from an array.

const removeDuplicates = (arr) => {
  const unique = [];

  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }

  return unique;
}


const arr = [1, 2, 2, 3, 4, 4];
console.log(removeDuplicates(arr))