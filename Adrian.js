 let arr = [];

 for (let i = 0; i < 13; i++) {
   arr.push(Math.floor(Math.random() * 100) + 1);
 }

 console.log(arr);

let evens = [];
let odds = [];

for (const num of arr) {
  if (num % 2 === 0) {
    evens.push(num);
  } else {
    odds.push(num);
  }
}

console.log("Evens:", evens);
console.log("Odds:", odds);