const express = required("express");
const hbs = required("hbs");
const path = required("path");

const app = express();

const port = process.env.PORT || 3000;

app.get("/",(req,res) => {
    res.send("Hello this first first express app.")
});

app.listen(port,() => {
    console.log("Server is listening on port" + port)
});