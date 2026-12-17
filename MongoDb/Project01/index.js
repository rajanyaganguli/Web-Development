const express=require("express");
const fs=require("fs");
const mongoose=require("mongoose");

const app=express();
const port=8000;

//connection
mongoose.connect("mongodb://127.0.0.1:27017/youtube-app-1")
        .then(()=>console.log("MongoDB connected")).catch((err)=>console.log("Mongo Error",err));

//Schema
const userSchema=new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    jobTitle:{
        type: String,
    },
    gender:{
        type: String,
    }
},
{timestamps:true}
);

const User=mongoose.model('user',userSchema);

//MiddleWare- Plugin
app.use(express.urlencoded({extended:false}));

app.use((req,res,next)=>{
    console.log("Hello from middleare 1");
    //return res.json({mgs:"Hello from middleware 1"});
    req.myUserName="rinagang.dev";
    next();
});

app.use((req,res,next)=>{
    console.log("Hello from middleare 2",req.myUserName);
    //return res.json({mgs:"Hello from middleware 2"});
    next();
});

app.use((req,res,next)=>{
    fs.appendFile('log.txt',`${Date.now()}: ${req.method}: ${req.path}\n`,(err,data)=>{
        next();
    });
});

//Routes
app.get('/api/users',async(req,res)=>{
    const allDbUsers=await User.find({});
    //console.log(req.headers);
    //res.setHeader('X-myName','Rani');//custom header
    //Always add X to custom header
    //console.log("I am in get route", req.myUserName);
    return res.json(allDbUsers);
});

app.get('/users',async(req,res)=>{
    const allDbUsers=await User.find({});
    const html=`
        <ul>
        ${allDbUsers.map((user)=>`<li>${user.firstName} - ${user.email}</li>`).join("")}
        </ul>
    `;
    res.send(html);
});

app.route('/api/users/:id').get(async (req,res)=>{
    const user=await User.findById(req.params.id);
    // const id=Number(req.params.id);
    // const user=users.find((user)=>user.id===id);
    if(!user) return res.status(404).json({error: 'user not found'});
    return res.json(user);
}).patch(async(req,res)=>{
    await User.findByIdAndUpdate(req.params.id,{lastName:'Changed'})
    return res.json({status: "Success"})
}).delete(async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    return res.json({status: "Success"})
});

// app.get('/api/users/:id',(req,res)=>{
//     const id=Number(req.params.id);
//     const user=users.find((user)=>user.id===id);
//     return res.json(user);
// })

app.post('/api/users',async(req,res)=>{
    const body=req.body;
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
        return res.status(400).json({msg: "All feilds are required"});
    }
    const result=await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title,
    });

    console.log("Result:",result);
    return res.status(201).json({msg: "success"});
});

// app.patch('/api/users/:id',(req,res)=>{
//     //Edit the user with id
//     return res.json({status: "pending"});
// })
568
// app.delete('/api/users/:id',(req,res)=>{
//     //delete the user with id
//     return res.json({status: "pending"});
// })

app.listen(port,()=>console.log(`Server Started at Port ${port}`));