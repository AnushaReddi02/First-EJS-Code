const express = require("express");
const path = require("path");

let app = express();

// here we imported express using require() but not ejs coz,ejs is internally imported when we import the express so,we no need to import again seperately!

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

let port = 3000;

app.get("/",(req,res)=>{
  res.render("Home");
});

app.listen(port,()=>{
  console.log(`Listening at port ${port}`);
});