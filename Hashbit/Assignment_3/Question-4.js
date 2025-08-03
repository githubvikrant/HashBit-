let str = "JavaScript is an interesting language!";
let vowels = "aeiouAEIOU";
let vCount = 0, cCount = 0;

for (let ch of str) {
  if (/[a-zA-Z]/.test(ch)) {
    if (vowels.includes(ch)) vCount++;
    else cCount++;
  }
}

console.log(`${str}\n Vowels: ${vCount}, Consonants: ${cCount}`);
