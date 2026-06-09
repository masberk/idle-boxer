export const formatNumber = (num) => {
  if (typeof num !== "number" || isNaN(num) || !isFinite(num)) return "0";
  const abs = Math.abs(num);
  if (abs < 1000) {
    return num % 1 === 0 ? num.toString() : num.toFixed(1);
  }
  const suffixes = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
  const exp = Math.floor(Math.log10(abs) / 3);
  if (exp < suffixes.length) {
    const shortVal = num / Math.pow(10, exp * 3);
    return shortVal.toFixed(2) + suffixes[exp];
  }
  return num.toExponential(2);
};
