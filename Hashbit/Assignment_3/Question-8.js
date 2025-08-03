function repeatedSum(n) {
  while (n > 9) {
    console.log(`\nCurrent number: ${n}`);
    
    // Break the number into digits and log them
    let digits = n.toString().split('').map(Number);
    console.log(`Digits: ${digits.join(' + ')}`);
    
    // Sum the digits
    n = digits.reduce((sum, d) => sum + d, 0);
    
    console.log(`Sum: ${n}\n`);
  }
  return n;
}

console.log("Final single digit:", repeatedSum(456));//function is calculated first because everthing needs to be evaluated before printing anything
