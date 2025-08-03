function correctfn(sentence, wrong, correct) {
  return sentence.replace(wrong, correct);
}

// Example
console.log(correctfn("I love Javascript", "Javascript", "JavaScript")); // Corrected sentence
