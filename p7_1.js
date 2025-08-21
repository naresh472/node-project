const { error, time } = require("console");
const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const app = express();

app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));

app.use(expressLayouts);
app.set("layout","layouts/master");

app.use(express.static("public"));

app.get("/",(req,res)=>{
    res.render("login",{
        title: "login",
        error: null
    });
});

app.post('/login',(req,res)=>{

    const {username,password} = req.body;
    if(username == "naresh" && password == "pass@12")
    {
        res.render("greet",{
            title: "Greet",
            username: username,
            imgsrc: "images/battlegrounds-mobile-india_ze4x.jpg"
        });
    }
    else
    {
         res.render("login",{
        title: "login",
        error: "wrong id and password"
    });
    }


});

app.listen(3000,()=>{

    console.log("server started at http://localhost:3000");
});