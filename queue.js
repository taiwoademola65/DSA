class Queue{
  constructor(){
    this.container = [];
  }

  print(){
    return this.container
  }
  enqueue(item){
    return this.container.push(item)
  }

  dequeue(){
    return this.size()? this.container.shift() : 'Nothing for you'
  }

  size(){
    return this.container.length
  }
  front(){
    return this.size()? this.container[0]: 'nothing in front'
  }
  end(){
    return this.size()? this.container.pop() : 'There is nothing in the queue'
  }
  isEmpty(){
    return this.size()==0? true:false
  }
}

const newQueue = new Queue()

newQueue.enqueue('Praise')
console.log(newQueue.print());

