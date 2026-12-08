let myDate=new Date()
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toJSON());
console.log(myDate.toLocaleString());
console.log(typeof myDate);

let myCreatedDate=new Date(2023,0,23)//given date, can also give time
console.log(myCreatedDate.toDateString());
console.log(myCreatedDate.toLocaleDateString());

//exact timestamp dekhna hai to, like during designing polls and all. gives its value in miliseconds
let myTimeStamp=Date.now()
console.log(myTimeStamp);
console.log(myDate.getTime());//to get the value like prev 2 lines output gives. 
//it can be used to compare times. ex when designing polls, it helps to determine who has voted first

//to convert Date.now() to seconds from miliseconds
console.log(Math.floor(Date.now()/1000));

let newDate=new Date()
console.log(newDate);
console.log(newDate.getMonth()+1);
console.log(newDate.getDay());

newDate.toLocaleString('default',{
    weekday:"long"
})


