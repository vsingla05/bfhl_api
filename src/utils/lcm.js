function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

function lcmTwo(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function lcm(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("LCM input must be a non-empty array");
  }

  return arr.reduce((acc, val) => {
    if (!Number.isInteger(val)) {
      throw new Error("LCM array must contain integers only");
    }
    return lcmTwo(acc, val);
  });
}

module.exports = lcm;
