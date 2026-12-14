import mongoose from "mongoose";
import { type } from "node:os";

const GallerySchema = new mongoose.Schema({
     image: {
        type : String, 
        required : true
     },
  artName: {
    type : String , 
    required : true
  }, 
  type: {
    type : String , 
    required : true 
  }, 
  medium: {
    type : String ,
    required : true
  }, 
  subject: {
    type : String , 
    required : true
  },
  size: { 
    type : String, 
    required : true
  },
  description : {type :    String },

} , {timestamps : true}) 


const ArtCollection = mongoose.model(
  "ArtCollection",
  GallerySchema,
  "ArtCollection"
);

export default ArtCollection;