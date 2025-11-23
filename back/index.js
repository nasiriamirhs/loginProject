const cookieParser = require('cookie-parser')
const express = require('express')
const mongoose = require("mongoose")
const router = require('./routes')
const cors = require("cors")
const app = express()

mongoose.connect("mongodb://localhost:27017/loginDB")


app.use(cookieParser())
app.use(express.json())
app.use(cors({origin : "http://localhost:5173"
    , credentials : true
}))
app.use(router)

app.listen(3000)
