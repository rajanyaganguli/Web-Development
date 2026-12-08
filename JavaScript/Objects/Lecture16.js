//singleton

const mySym=Symbol("key1")// symbol

//object literals
//Object.create-constructor method
const JsUser={
    name:"Rajanya",
    "full name":"Rajanya Ganguli",
    [mySym]: "mykey1",
    age:21,
    location:"Berhampore",
    email: "rinaganguli.rt@gmail.com",
    isLoggedIn:false,
    lastLoginDays:["Monday","Saturday"]
}

console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser["full name"]);//as full name is declared in object in another pattern, this is the only way to access it
console.log(JsUser.mySym);//datatype of mySym is a problem here
console.log(typeof JsUser.mySym);//string
//so its type changed
//if we want to use it as a symbol, use [] in object, as well as in console.log
console.log(JsUser[mySym])

JsUser.email="rani.rg@gmail.com";
//Object.freeze(JsUser)//freezes the value, now the value ofmthe variable does not change further
JsUser.email="puja.rg@gmail.com";
console.log(JsUser);

//adding functions
JsUser.greeting=function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo=function(){
    console.log(`Hello JS user, ${this.name}`);
}
console.log(JsUser.greeting);//the function does not run. just displays that this thing is a function
console.log(JsUser.greetingTwo);//same output as above

console.log(JsUser.greeting());//function runs
console.log(JsUser.greetingTwo());//func runs