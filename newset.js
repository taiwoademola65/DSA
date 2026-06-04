// Add, has, delete, size, clear
const set1 = new Set()
set1.add(5)
set1.add(true)
set1.add(null)
set1.add('candy')
set1.add([1,2,3])
set1.delete(5)
// set1.clear()
console.log(set1.size);



const check = set1.has(98)
console.log(check);
if (!check) {
  console.log('not found'); 
  
}

console.log(set1);
