//const http=require("http");
const express=require("express");

const app=express();//handler function in express

app.get('/',(req,res)=>{
    return res.send("Hello from Home Page");
})

app.get('/about',(req,res)=>{
    return res.send("Hello "+req.query.myname);
})

function myHandler(req,res){
    // console.log("New Req Rec.");
    // console.log(req.headers);
    //console.log(req);
    if(req.url==="/favicon.ico") return res.end();
    const log=`${Date.now()}: ${req.method} ${req.url} New Req Received\n`;
    const myUrl=url.parse(req.url,true);
    //console.log(myUrl);
    fs.appendFile("log.txt",log,(err,data)=>{
        switch(myUrl.pathname){
            case '/':
                if(req.method==='GET') res.end("HomePage");
            break;
            case '/about': 
            const username=myUrl.query.myname;
            res.end(`Hi ${username}`);
            break;
            case '/search':
                const search=myUrl.query.search_query;
                res.end("Here are your search results for "+search);
                break;
            case '/signup':
                if(req.method==='GET') res.end("This is a signup form");
                else if(req.method==='PUSH'){
                    //db query
                    res.end("Success");
                }
            default: res.end("404");
        }
    })
}

//const myServer=http.createServer(app);

//myServer.listen(8000,()=> console.log("Server Started!"));
app.listen(8000,()=> console.log("Server Started!"))