import {Router} from "express";
import {auth} from '../middlewares/auth.js';
import {getAllUsers,createUser, getOneUser,deleteUser,updateUser,loginUser,passwordChange,profileUpdate} from './../controllers/users.controller.js';
const router=Router();
router.post('/',createUser);
router.get('/',auth,getAllUsers);
router.post('/login',loginUser);
router.get('/:id',auth,getOneUser);//:id parameter
router.delete('/:id',deleteUser);
router.put('/:id',auth,updateUser);
router.get('/profile',(req,res)=>{
    res.send('User profile page');
});
router.patch('/change-password',auth,passwordChange);
router.patch('/update-profile',profileUpdate);


export default router;
