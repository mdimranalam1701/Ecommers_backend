import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },

    password:{
        type:String,
        required:true,
        select:false
    },

    role:{
        type:String,
        enum:["user","admin","vendor"],
        default:"user"
    },

    isverify:{
        type:Boolean,
        default:false
    },
    refreshToken: {
        type:String,
        select:false
    }
},{timestamps:true});

export const User = mongoose.model("User",userSchema);