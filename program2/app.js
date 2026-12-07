const express = require("express");


const app = express();
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});
app.post("/index", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    if(username=="24WH1A05R7" && password=="1234"){
        res.send("Login successful");
    }else{
        res.send("Invalid username or password");
    }
});

app.get("/style.css", (req, res) => {
    res.sendFile(__dirname + "/style.css");
});


app.listen(3000, () => {
    console.log(`Registration app running at http://localhost:3000/`);
});
