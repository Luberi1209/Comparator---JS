
function comparator(a, b) {
  if (a.length > b.length) return 1;
  if (a.length < b.length) return -1;
  return 0;
}


let comparator2 = function(a, b) {
  if (a.length > b.length) return 1;
  if (a.length < b.length) return -1;
  return 0;
};


let comparator3 = (a, b) => {
  if (a.length > b.length) return 1;
  if (a.length < b.length) return -1;
  return 0;
};


console.log(comparator("John", "Jack"));   
console.log(comparator2("Anna", "Jessica")); 
console.log(comparator3("Andrei", "Olga"));    
