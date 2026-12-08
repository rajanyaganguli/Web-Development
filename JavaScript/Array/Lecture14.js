//Array
//arrays r dynamic in js
//not all elements accessible as a whole, same as other languages
//makes shallow copy
const myArr=[0,1,2,3,4,5,true,"hitesh"]// diff datatype elements allowed in a single array
const myArr2=new Array(1,2,3,4);

//array methods
myArr.push(6)
console.log(myArr)
myArr.pop()
console.log(myArr)

myArr.unshift(9) //pushes element at front
myArr.shift()// pops element from front

console.log(myArr.includes(9));
console.log(myArr.indexOf(5));

const newArr=myArr.join()//converting to string
console.log(myArr);//array
console.log(newArr);//string

//slice, splice

//original array not changing
console.log("A",myArr);
const myn1=myArr.slice(1,3)
console.log(myn1);
console.log("B",myArr);

//original array changes, includes range
const myn2=myArr.splice(1,3)
console.log(myn2);
console.log("C",myArr);

