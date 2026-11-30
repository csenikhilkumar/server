const express = require("express")
const app = express()

app.get("/health",(req,res)=>{
    res.status(200).json({
        message : "server health is good and running smoothly"
    })
})


app.listen(3000,"0.0.0.0",()=>{
    console.log("server running on port 3000")
})