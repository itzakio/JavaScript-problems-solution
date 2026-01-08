// Write a function that prints numbers from 1 to 20.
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
