const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({

    username:{
        type:String,
        reqired:true,
        unique:true
    },
    email:{
        type:String,
        reqired:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        enum:['user','artist'],
        default:"user"
    }
})


const usermodel=mongoose.model("user",userSchema)


module.exports=usermodel