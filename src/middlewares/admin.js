const isAdmin =(req,res,next)=>{
    const userRole =req.user.role;
    if(userRole != 'ADMIN'){
        return res.status(403).json({message:"Forbidden"});
    }
    next();
}
//const checkPermission=(permissions)=>{
    //return(req,res,next)=>{
        //const userPermission=req.user.permissions;
        //const hasPermission=permissions.every(permission=> userPermissions.includes(permission));
        //if(!hasPermission){
        //return res.status(403).json({message:"Forbidden"})
        //}
        //next();
        //};
    //};
    export {isAdmin,checkPermission};