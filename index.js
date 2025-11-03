import express from 'express'
import bodyParser from 'body-parser'
import mongoose from 'mongoose'

const app = express()
app.use(bodyParser.urlencoded({extended: true}))

app.use(express.json())

//DataBase Connection
const conn = mongoose.connect('mongodb://localhost:27017/exam')
if(conn){
    console.log("connected")
}

// Model
const UserSchema = new mongoose.Schema({
    name: String,
    age: Number
})

const User = mongoose.model('User',UserSchema)

if(User){
    console.log("Table Created")
}

app.set("view engine",'ejs')

app.get('/', (req,res) => {
    res.render('index')
})

app.post('/display',async (req,res) => {
    try {
        const {name,age} = req.body;
    
        const user = await User.create({
            name:name,
            age:age
        })

        res.render('display',{name,age})
    } catch (error) {
        console.log("ERROR:",error)
        res.send("Internal Server Error").status(500)
    }
})

app.listen(3000, ()=>{
    console.log("Server Running http://localhost:3000")
})