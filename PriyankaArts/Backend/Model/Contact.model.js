import mongoose from "mongoose";


const ContactSchema = new mongoose.Schema({
     name:{
        type : String,
        required : true
     },
     email:{
        type : String,
        required : true
     },
     enquiry:{
        type : String
     },
     message:{
        type : String
     }

}, {timestamps : true}) 

const ContactUsers = mongoose.model("ContactUsers" , ContactSchema , "ContactUsers")

export default ContactUsers ; 