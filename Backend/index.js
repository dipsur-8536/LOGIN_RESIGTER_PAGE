import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import userRoute from './routes/user.routes.js'
import cors from 'cors'

dotenv.config()

const app = express()
app.use(cors())

const port = process.env.PORT || 4000
const URI = process.env.MONGODB_URI

try {
    mongoose.connect(URI)
    console.log('DB connected')
} catch (error) {
    console.log(error) 
}

app.use(express.json())

app.use(express.urlencoded({ extended: true }));


app.use('/user',userRoute)

app.listen(port,() => {
    console.log('app is listening port:',port)
})