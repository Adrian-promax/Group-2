let arr = [2, 3, 4, 5, 10, 11, 15, 17, 20];

let dieselPrice = 196;

function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

for (let i = 0; i < arr.length; i++) {
  if (isPrime(numbers[i])) {
    console.log(numbers[i] + " is Prime");
  } else {
    console.log("Not Prime → Diesel Price in Kenya: " + dieselPrice);
  }
}
