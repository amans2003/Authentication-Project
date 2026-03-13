require("dotenv").config();
const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const UserModel = require('./userModel')

// Sharing the req from frontend to backend     
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Check
app.get('/' , (req,res)=>{
    res.send("Hello Aman !")
})

// SignUp
// PATH : http://localhost:3000/register
app.post('/register' , async (req, res)=>{
    let {name, age, email, password} = req.body;
    let user = await UserModel.findOne({email})
    if(user) return res.status(500).send("User already exists")

        bcrypt.genSalt(10, function(err, salt) {
      bcrypt.hash(password,salt, async function(err, hash) {
       let user = await UserModel.create({
        name,
        age,
        email,
        password : hash
      });

      let token  = jwt.sign({email : email , userid : user._id} , process.env.JWT_SECRET)
        res.cookie("token", token)
        res.send('Created Successfully')

    })
    }) 
    }); 

    // LogIn
    // PATH : http://localhost:3000/login
app.post('/login' , async (req, res)=>{
    let {email, password} = req.body;
    let user = await UserModel.findOne({email})
    if(!user) return res.status(500).send("Somthing went wrong !");

    bcrypt.compare(password, user.password, function(err, result) {
        if(result) {
             let token  = jwt.sign({email : email , userid : user._id} , process.env.JWT_SECRET);
             res.cookie("token", token);
            res.status(200).send("LogIn Successfully")
           
        }
            
        else res.send("LogIn Again")
    });
    }); 


    //  Logout
    // PATH :  http://localhost:3000/logout
app.get('/logout' , (req, res)=>{
    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })
})



app.listen(3000);