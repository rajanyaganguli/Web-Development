const arr1=[1,2,3]
const arr2=[4,5,6]
const all=arr1.concat(arr2)
console.log(all);// combines two or more arrays

//Spread
const all2=[...arr1,...arr2]// same function as concat, allows multiple values easily, more prefereable
console.log(all2);

const arr=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array=arr.flat(Infinity)//spread out all the elements as a normal array from such a complex array
// the parameter here can contain layers. matlab kitne bracket tak normal array me convert krna hai
console.log(real_another_array);

console.log(Array.isArray("Rajanya"));
console.log(Array.from("Rajanya"));

console.log(Array.from({name:"Rajanya"}));// interesting, bolna padta hai keys se array banana hai ya elements se
//output for this:- [] (if not specified)

let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3));//returns a new array with set of elements given in parameter



