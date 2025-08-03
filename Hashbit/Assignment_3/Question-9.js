function countWords(paragraph) {
  return paragraph.trim().split(/\s+/).length;
}

let para = "This is a test paragraph with several words.";
console.log(countWords(para)); // Output: 8
