const express=require("express");
const fs=require("fs");
const users=require("./MOCK_DATA.json");

const app=express();
const port=8000;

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
app.get('/api/users',(req,res)=>{
    console.log(req.headers);
    res.setHeader('X-myName','Rani');//custom header
    //Always add X to custom header
    console.log("I am in get route", req.myUserName);
    return res.json(users);
});

app.get('/users',(req,res)=>{
    const html=`
        <ul>
        ${users.map((user)=>`<li>${user.first_name}</li>`).join("")}
        </ul>
    `;
    res.send(html);
});

app.route('/api/users/:id').get((req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);
    if(!user) return res.status(404).json({error: 'user not found'});
    return res.json(user);
}).patch((req,res)=>{
    //Edit the user with id
    return res.json({status: "pending"})
}).delete((req,res)=>{
    //delete the user with id
    return res.json({status: "pending"})
});

// app.get('/api/users/:id',(req,res)=>{
//     const id=Number(req.params.id);
//     const user=users.find((user)=>user.id===id);
//     return res.json(user);
// })

app.post('/api/users',(req,res)=>{
    const body=req.body;
    if(!body || !body.first_name || body.last_name || body.email || body.gender || body.job_title){
        return res.status(400).json("All feilds are required");
    }
    users.push({...body,id: users.length+1});
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
        return res.status(201).json({status: "success",id: users.length});
    });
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