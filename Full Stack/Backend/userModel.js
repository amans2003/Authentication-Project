const mongoose = require('mongoose');


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection error:", err));

 const userSchema = mongoose.Schema({
        name : String,
        age : Number,
        email : String,
        password : String,
       
})

module.exports = mongoose.model("user", userSchema);