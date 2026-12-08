// const score=400
// console.log(score);

// const balance=new Number(100.23789)
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));

// const otherName=23.8966
// console.log(otherName.toPrecision(2));

// const hundreds=100000
// // adding commas according to indian rule
// console.log(hundreds.toLocaleString('en-IN'));

// console.log(Math,abs(-4));
// console.log(Math.round(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));
// console.log(Math.min(4,3,6,8));
// console.log(Math.max(4,3,6,8));

console.log((Math.random()*10)+1);//value always come between 0 and 1 by default
// 10 is * if we want integer number. +1 is for numbers like 0.01. To avoid 0 again as 0.01*10=0.1, we use +1

const min=10
const max=20
//to get a random number between a range like 10 and 20
console.log(Math.floor(Math.random()*(max-min+1))+min);


