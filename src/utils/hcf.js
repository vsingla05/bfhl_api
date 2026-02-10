function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

function hcf(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("HCF input must be a non-empty array");
  }

  return arr.reduce((acc, val) => {
    if (!Number.isInteger(val)) {
      throw new Error("HCF array must contain integers only");
    }
    return gcd(acc, val);
  });
}

module.exports = hcf;
