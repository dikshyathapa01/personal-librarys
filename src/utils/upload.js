import fs from "fs";
import path from 'path';
const uploadDir = path.join(process.cwd(), 'upload');
   //  const file=req.files?.profile_picture;
const updateProfile = async(file,allowedMimes,res) => {
    if(!fs.existsSync(uploadDir)){
      fs.mkdirSync(uploadDir);
    }
     
   if(!file){
     return  res.status(400).json({message:"file not received"});
    } 
   //postman bata pathako file laii linxa 
  if (!allowedMimes.includes(file.mimetype)) {
        res.status(400).json({message:"invalid file type"});
    }
  const fileName= `${Date.now()}_${file.name}`;//filename generate garya
    const fullFilePath=path.join(uploadDir,fileName);
   const fileUri=`/upload/${fileName}`;
    //uri-paxadi ko path matra ,url-puraii path
    //save file into new given directory
   
    fs.writeFileSync(fullFilePath,file.data); //file uri laii save garya
// sabai tira use garna milne banaune ani ja cahine tya function call garne ya paila function create garne
 

   return fileUri;
}
export {updateProfile};
  