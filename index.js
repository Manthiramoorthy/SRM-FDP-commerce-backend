const express = require('express')
const app = express()
const cors = require('cors')

const productRouter = require("./router/productRouter")

const mongoose = require('mongoose')
app.use(express.json())
app.use(cors())

app.use("/list", productRouter)

const PORT = 8080
app.listen(PORT, () => {
    console.log(`Backend server started in port ${PORT}`)
})

// Connect back end with database
mongoose.connect("mongodb://0.0.0.0:27017/SRM_DEMO")
    .then(() => console.log("Mongo db connected"))
    .catch((err) => console.error(err))