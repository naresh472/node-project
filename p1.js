const fs = require("fs");
const express = require('express');
const app = express();

const port = 3000;

app.get("/sync",(req,res)=>{

    const data = fs.readFileSync('info.txt','utf-8');
    res.send(`<h1>${data}</h1>`);

});

app.get("/async",(req,res)=>{

    fs.readFile("info.txt",(err,data)=>{

        if(err)
        {
            res.status(404).send(`<h1>unable to open file</h1>`);
        }
        else{
            res.status(200).send(`<h1>${data}</h1>`);

        }

    });
    

});
app.listen(port,()=>{
    console.log(`server started in http://localhost:${port}`);
})
