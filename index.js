//importing express module
const express = require("express")

//instaling sarver
const app = express()      

//API -1
app.get('/hello/', (req, res) => {
  res.status(200).json({
    message: "Hello World",
    "status": "success"
})
})
//API -2
app.get('/', (req, res) => {   
   res.send("Home page.....")
})
app.listen(7000, () => {
   console.log("Server is running on port 7000")
})
