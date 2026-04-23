let arr = [18, 23, 23, 16, 17];

let sum = 0;

for (const age of arr) {
  sum += age;
}

console.log("Sum of ages:", sum);

let average = sum / arr.length;

console.log("Average of ages:", average); 