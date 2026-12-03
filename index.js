const env = require("dotenv")
env.config()
const express = require("express")
require("./db")
const studentRoutes = require("./routes/studentRoutes")
const courseRoutes = require("./routes/courseRoutes")
const scoreRoutes = require("./routes/scoreRoutes")

const multer = require("multer")

const app = express()
app.use(express.json())
app.use(studentRoutes)
app.use(courseRoutes)
app.use(scoreRoutes)

app.get("/", (req, res) => res.send("My name is Jonah"))

app.use((err,req,res,next)=>{
    console.log(err.code) 
    if (err.code == "LIMIT_FILE_SIZE"){
    res.status(500).json({message: `${err.field} is too large`})
    }
        if (err.code == "BIG FILE"){
    res.status(500).json({message: `${err.code}, only image are allowed`})
    }
})

app.listen(2026, () => console.log("Server is actively running on port 2026"))