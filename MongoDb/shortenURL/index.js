const express=require("express");
const {connectToMongoDB}=require("./connection");
const urlRoute=require("./routes/url");
const URL=require("./models/url");

const app=express();
const PORT=8001;

app.use(express.json());
connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(()=>console.log("MongoDb connected"));

app.use("/url",urlRoute)

app.get('/:shortId',urlRoute);

app.listen(PORT, ()=>console.log(`Server Started at PORT:${PORT}`));

