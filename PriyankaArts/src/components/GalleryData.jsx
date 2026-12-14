import { useState , useEffect } from "react";





const GalleryData = function(){

    const [data , Setdata] = useState([]); 
  useEffect(()=>{
     const fetchArt = async ()=>{
               try{
                const response  = await fetch("http://localhost:5000/api/artwork"); 
                const result  = await response.json(); 
                Setdata(result.data)
               }catch(err){
                console.log("Api not working" , err)
               }
               
     }
     fetchArt()
    },[])

 return {data}
}



export default GalleryData