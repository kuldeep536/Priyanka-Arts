import express from "express"
let Galrouter = express.Router(); 
import ArtCollection from "../Model/Gellerymodel.js";

// Galrouter.get("./api/artwork", async (req,res)=>{
     
//     try{
//         const response  = await ArtCollection.find(); 
//         res.status(200).json(response) 
//     }catch(error){
//         console.log(error); 

//         res.status(500).json({
//             message: error.message
//         })
//     }
// })

// READ ALL ARTWORKS
Galrouter.get("/artwork", async (req, res) => {
  try {
    const {artName , medium , type} = req.query;
    const box = {};
    if(artName){
        box.artName = {
          $regex : artName , 
          $options : "i"
        }
    }
    if(medium){
      box.medium = medium
    }
    if(type){
      box.type = type
    }
    const artworks = await ArtCollection.find(box);

    res.status(200).json({
      success: true,
      count: artworks.length,
      data: artworks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

Galrouter.get("/artworks/:id", async (req,res) =>{

  try{
                const id = req.params.id ; 
                const result = await ArtCollection.findById(id);  
                // Check if artwork exists
        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Artwork not found"
            });
        }
                res.status(200).json({
                  data: result , 
                  message: "Data founded"
                })
              }catch(err){
                res.status(404).json({
                  message: err.message
                })
              }
} , )
export default Galrouter;