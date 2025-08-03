let input = {
  student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
  student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
  student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
};

let output = Object.entries(input).map(([key, subjects]) => {
  let marks = Object.values(subjects);
  let avg = Math.floor(marks.reduce((a, b) => a + b, 0) / marks.length);
  return { [key]: { average: avg } };
});

console.log(output);
