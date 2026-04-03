import express from "express";
import {auth} from '../middlewares/auth.js';
import {getUserReadById,addUserRead,updateUserRead,deleteUserRead,
  updateStatus,} from "./../controllers/userRead.controller.js";

const router = express.Router();

router.get("/",getUserReadById);
router.post("/",auth,addUserRead);
router.get("/:id", getUserReadById);
router.patch("/:id", updateUserRead);
router.delete("/:id", deleteUserRead);

router.patch("/:id/status", updateStatus);

export default router;