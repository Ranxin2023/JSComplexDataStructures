import MultiSet from "./multiset.js";

const mulSet = new MultiSet();
mulSet.insert(2)
mulSet.insert(5)
mulSet.insert(0)
mulSet.insert(2)
console.log(`The size of mulSet is ${mulSet.size()}`)
console.log(`The min number in set is ${mulSet.begin()}`)


