class Stack {
  constructor(){
    this.container = {}
    this.count = 0

  }

length(){
  return this.count
}

  isEmpty(){
    if (this.length()==0) {
      console.log('container is empty');     
    }else{
      console.log('not empty');
    }
  }

  push(item){
    this.container[this.count] = item
    this.count ++
  }

  peekFirst(){
    return this.length == 0? 'Nothing for you':this.container [0]
  }

  peekLast(){
    return this.length ==0? 'nothing for you':this.container[this.count -1]
  }
}

const stackOne = new Stack()
// console.log(stackOne.length());
// stackOne.isEmpty()
stackOne.push('Developer')
stackOne.push('Designer')
stackOne.push('Auditor')
stackOne.push('Instructor')
console.log(stackOne.container);


