function linkedList(){
  let list = {}
  list.Value = null
  list.nextNode = null

  const append = function(value){
    if(list.Value === null){
      list.Value = value
      list.nextNode = null
    }
    else{
      getLast(list, value)
    }
  }

  const prepend = function(value){
    if(list.Value === null){
      list.Value = value
      list.nextNode = null
    }
    else{
      let prepend = list.nextNode
      list.nextNode = {Value: list.Value, nextNode: prepend}
      list.Value = value
    }
  }

  const size = function(){
    if(list.Value === null){
      return 0
    }
    else{
      let count = 1
      return getSize(list, count)
    }
  }

  const head = () => list

  const tail = function(){
    return getTail(list)
  }

  const at = function(index){
    if(index === 0){
      return list
    }
    else{
      let nodeCount = 0
      function getNode(node, index){
        if(nodeCount<index){
          nodeCount++
          return getNode(node.nextNode, index)
        }
        else{
          return node
        }
      }
      return getNode(list, index)
    }
  }

  const pop = function(){
    let count = 1
    const newCount = (getSize(list, count))-2
    let tracker = 0
    deleteLast(list, newCount, tracker)
  }

  const contains = function(value){
    return check(list, value)
  }

  const find = function(value){
    let count = 0
    return search(list, value, count)
  }

  const toString = function(){
    return string(list)
  }

  const insertAt = function(value, index){
    let count = 1
    addValue(list, index, count, value)
  }

  const removeAt = function(index){
    let count = 1
    removeValue(list, index, count)
  }
  
  return {append, prepend, size, head, tail, at, pop, contains, find, toString, insertAt, removeAt}
}

function getLast(node, value) {
  if (node.nextNode === null) {
    node.nextNode = {Value: value, nextNode: null}
    return 
  }
  return getLast(node.nextNode, value)
}

function getSize(node, count){
  if (node.nextNode === null) { 
    return count
  }
  count +=1
  return getSize(node.nextNode, count)
}

function getTail(node){
  if (node.nextNode === null) {
    return node
  }
  return getTail(node.nextNode)
}

function deleteLast(node, count, tracker){
  if (tracker < count) {
    return deleteLast(node.nextNode)
  }
  node.nextNode = null
}

function check(node, value){
  if(node.Value === value){
    return true
  }
  else if(node.nextNode === null){
    return false
  }
  else{
    return check(node.nextNode, value)
  }
}

function search(node, value, count){
  if(node.Value === value){
    return count
  }
  else if(node.nextNode === null){
    return null
  }
  count++
  return search(node.nextNode, value, count)
}

function string(node){
  if(node.nextNode === null){
    return `(${node.Value}) -> ` + null
  }
  return `(${node.Value}) -> ` + string(node.nextNode)
}

function addValue(node, index, count, value){
  if(node.nextNode === null){
    node.nextNode = {Value: value, nextNode: null}
    return
  }
  else if(index === 0){
      let prepend = node.nextNode
      node.nextNode = {Value: node.Value, nextNode: prepend}
      node.Value = value
      return
  }
  else if(count === index){
    let prepend = node.nextNode
    node.nextNode = {Value: value, nextNode: prepend}
    return
  }
  count++
  return addValue(node.nextNode, index, count, value)
}

function removeValue(node, index, count){
  if(node.nextNode === null){
    return
  }
  if(index === 0){
    node.Value = node.nextNode.Value
    node.nextNode = node.nextNode.nextNode
    return
  }
  else if(count === index){
    node.nextNode = {Value: node.nextNode.nextNode.Value, nextNode: node.nextNode.nextNode.nextNode}
    return
  }
  else if(node.nextNode === null){
    return
  }
  count++
  return addValue(node.nextNode, index, count)
}

const animals = linkedList()
animals.append("dog")
animals.append("cat")
animals.prepend("cow")
console.log(animals.head())
console.log(animals.size())
console.log(animals.tail())
console.log(animals.at(1))
animals.pop()
console.log(animals.head())
console.log(animals.contains("cat"))
console.log(animals.contains("dog"))
console.log(animals.find("cow"))
console.log(animals.find("dog"))
console.log(animals.find("cat"))
console.log(animals.toString())
animals.insertAt("pig", 0)
animals.insertAt("hen", 1)
animals.insertAt("lion", 4)
animals.insertAt("turtle", 3)
console.log(animals.head())
animals.removeAt(1)
console.log(animals.head())

