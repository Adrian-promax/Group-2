let arr = [2, 3, 4, 5, 8, 11, 15, 17, 20];

const dieselPriceKenya = "KES 300 per litre";

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

for (const num of arr) {
  if (isPrime(num)) {
    console.log(num + " is prime");
  } else {
    console.log("Not prime → Diesel price in Kenya: " + dieselPriceKenya);
  }
}