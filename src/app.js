const express = require('express')
const app = express();
const PORT = process.env.PORT || 1234


app.get('/',(req,res)=>{
    res.send("Hello world");
})

app.get('/about',(req,res) => {
    res.send("About route");
})

app.listen(PORT,()=>{
    console.log(`server is listening at http://localhost:${PORT}`)
})