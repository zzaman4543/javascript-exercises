const add = function(num1, num2) {
	return num1 + num2;
};

const subtract = function(num1, num2) {
	return num1 - num2;
};

const sum = function(numbers) {
  const initialTotal = 0;

	const finalTotal = numbers.reduce((currentTotal, number) => {
    return currentTotal + number;
  }, initialTotal);

  return finalTotal;
};

const multiply = function(numbers) {
  const initialProduct = 1;

  const product = numbers.reduce((currentProduct, number) => {
    return currentProduct * number;
  }, initialProduct);

  return product;
};

const power = function(base, exponent) {
	return base ** exponent;
};

const factorial = function(number) {
	let result;

  if (number === 0) {
    result = 1;
  }
 
  for (let i = number; i > 0; i--) {

    if (i === number) {
      result = number;
      continue;
    }

    result *= i;
  }

  return result;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
