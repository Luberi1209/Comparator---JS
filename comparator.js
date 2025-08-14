// Function Declaration
function comparator(a, b) {
  if (a.length > b.length) return 1;
  if (a.length < b.length) return -1;
  return 0;
}

// Function Expression
let comparator2 = function(a, b) {
  if (a.length > b.length) return 1;
  if (a.length < b.length) return -1;
  return 0;
};

// Arrow Function
let comparator3 = (a, b) => {
  if (a.length > b.length) return 1;
  if (a.length < b.length) return -1;
  return 0;
};

// Тест
console.log(comparator("John", "Jack"));    // 0
console.log(comparator2("Anna", "Jessica")); // -1
console.log(comparator3("Andrei", "Olga"));    // 1
