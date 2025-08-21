const fs = require("fs");

const express = require('express');
const app = express();
const path = require('path');

const port = 3000;

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "image")));



app.get('/',(req,res)=>{
     res.sendFile(path.join(__dirname,'layouts/login.html'));
});

app.post('/home',(req,res)=>{
   const {username,password} = req.body;
    if(username == "naresh" && password == "pass@12")
    {
        res.sendFile(path.join(__dirname,"layouts","getFileData.html"));

    }
    else
    {
        res.send(`wrong id & password`);

    }
    
});

app.get('/setFile',(req,res)=>{
    const {fileName,content} = req.query;
    fs.writeFileSync(fileName,content);
    res.redirect(`/showfilecontent/${fileName}`);
});

app.get('/showfilecontent/:filename',(req,res)=>{
    const fileName = req.params.filename;
    fs.readFile(fileName,'utf-8',(err,data)=>{
        if(err)
        {
            res.send('unable to open file');
        }
        else{
            res.send(data);
        }
    });
});

app.listen(port,()=>{
    console.log(`server started in http://localhost:${port}`);
});