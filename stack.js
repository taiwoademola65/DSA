class stack {
  constructor(){
    this.container = ['fish']
  }

  length() {
    return this.container.length;
  }

  isEmpty(){
    // if (this.length()==0) {
    //   return {status: true, message: 'Stack is empty'};
    // }else{
    //   return {status:false, message: 'Stack is not empty'};
    // }

    // to make it one line of code using tenary operator
      return this.length()==0?{status: true, message: 'Stack is empty'}:{status:false, message: 'Stack is not empty'} 
  }

  push(item){
    this.container.push(item);
  }

  pop(){
    if(this.length()==0){
      console.log('The stack is empty, nothing to remove');
    }else{
      this.container.pop()
    }
  }

  print(){
    return this.container;
  }

  peekFirst(){
    return this.isEmpty().status===true?'nothing to peek, stack is empty':this.container[0]
  }
  
  peekLast(){
    return this.isEmpty().status===true?'nothing to peek, stack is empty':this.container[this.container.length-1]
  }

  
}

const stack1 =  new stack ()
stack1.push('pepper')
console.log(stack1.isEmpty());



// Assignment
// use an object to implement a stack
// read on set theories and venn diagram