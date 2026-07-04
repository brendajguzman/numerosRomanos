const input = document.getElementById("number");
const button = document.getElementById("convert-btn");
const output = document.getElementById("output");

const romanMap = [
  { value: 1000, symbol: "M" },
  { value: 900, symbol: "CM" },
  { value: 500, symbol: "D" },
  { value: 400, symbol: "CD" },
  { value: 100, symbol: "C" },
  { value: 90, symbol: "XC" },
  { value: 50, symbol: "L" },
  { value: 40, symbol: "XL" },
  { value: 10, symbol: "X" },
  { value: 9, symbol: "IX" },
  { value: 5, symbol: "V" },
  { value: 4, symbol: "IV" },
  { value: 1, symbol: "I" }
];

function convertToRoman(num) {
  let result = "";

  for (let i = 0; i < romanMap.length; i++) {
    while (num >= romanMap[i].value) {
      result += romanMap[i].symbol;
      num -= romanMap[i].value;
    }
  }

  return result;
}

button.addEventListener("click", () => {
  const value = input.value.trim();
  const number = parseInt(value);

  // Validación: vacío o no número
  if (!value || isNaN(number)) {
    output.textContent = "Please enter a valid number";
    return;
  }

  // Menor a 1
  if (number < 1) {
    output.textContent = "Please enter a number greater than or equal to 1";
    return;
  }

  // Mayor o igual a 4000
  if (number >= 4000) {
    output.textContent = "Please enter a number less than or equal to 3999";
    return;
  }

  // Conversión
  const roman = convertToRoman(number);
  output.textContent = roman;
});