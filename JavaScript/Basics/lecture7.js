let value=3
let negValue=-value
console.log(value)
console.log(negValue)
console.log(2+2)
console.log(2/3)
console.log(2%3)

console.log(2>3)
console.log("2">1)

console.log(null<=0)//unpredictable output
console.log(null>=0)//unpredictable output
//avoid comparision with null and undefined
console.log("2"==2)//true as "2" is converted to int 2
console.log("2"===2)// false as string 2 remains a string 

const id=Symbol('123')
const anotherId=Symbol('123')
console.log(id==anotherId);

const heroes=["Shaktiman","Naagraj","doga"];

//object
let myObj={
    name:"Rajanya",
    age:22
}
const myFunc=function(){
    console.log("Hello world");
}

console.log(anotherId)