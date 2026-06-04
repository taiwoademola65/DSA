const container = new Set()

container.add('Joshua')
container.add('Samuel')
container.add('Samson')
container.add('John')
container.add('Abel')


console.log(container);
console.log(container.size);
console.log(container.has('Samuel'));
console.log(container.delete('Joshua'));
container.clear();
console.log(container);



