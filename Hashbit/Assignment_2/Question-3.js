function findTax(salary) {
  let tax = 0;
  switch (true) {
    case salary > 0 && salary <= 500000:
      tax = 0;
      break;
    case salary <= 1000000:
      tax = salary * 0.10;
      break;
    case salary <= 1500000:
      tax = salary * 0.20;
      break;
    case salary > 1500000:
      tax = salary * 0.30;
      break;
    default:
      tax = 'Invalid salary';
  }
  return tax;
}

// Example usage:
console.log(findTax(400000));   // 0
console.log(findTax(900000));   // 90000
console.log(findTax(1400000));  // 280000
