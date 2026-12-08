//singleton object
// const tinderUser=new Object()
// console.log(tinderUser);

const tinderUser={};
tinderUser.id="123abs"
tinderUser.name="Sammy"
tinderUser.isLoggedIn=false

console.log(tinderUser);

//nested object
const regularUser={
    email:"rinaganguli.rt@gmail.com",
    fullname:{
        userFullName:{
            firtname:"Rajanya",
            lastName:"Ganguli"
        }
    }
}

console.log(regularUser.fullname);

//to combine two objects
const obj1={1:"a",2:"b"};
const obj2={3:"a",4:"b"}

const obj3=Object.assign({},obj1,obj2)//{} is an optional parameter jo guarentee deta hai ki sab kaam thik se ho jayega
console.log(obj3);

const obj4={...obj1,...obj2}//another way to combine objects
console.log(obj4)

const users=[
    {
        id:1,
        email:"h@gmail.com"
    },
    {
        id:1,
        email:"h@gmail.com"
    }
]
//accessing these values
users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));//database of these keys is array
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLogged'));//checks if the object has these keys
