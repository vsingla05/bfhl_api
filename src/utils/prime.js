function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function getPrimes(arr) {
  if (!Array.isArray(arr)) {
    throw new Error("Prime input must be an array of integers");
  }

  return arr.filter(
    (num) => Number.isInteger(num) && isPrime(num)
  );
}

module.exports = getPrimes;
