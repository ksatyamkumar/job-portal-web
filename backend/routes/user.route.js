// import express from "express"
// import {login, logout, register, updateProfile } from "../controllers/user.controller.js";
// import isAuthenticated from "../middleware/isauthenticated.js";
// import { singleUpload } from "../middleware/multer.js";

// const router=express.Router();

// router.route("/register").post(singleUpload,register)
// router.route("/login").post(login)
// router.route("/profile/update").post(isAuthenticated ,singleUpload, updateProfile)
// router.route("/logout").get(logout)

// export default router;

import express from "express";
import { login, logout, register, updateProfile } from "../controllers/user.controller.js";
// import isAuthenticated from "../middlewares/isAuthenticated.js";
// import { singleUpload } from "../middlewares/multer.js";
import isAuthenticated from "../middleware/isauthenticated.js";
import { singleUpload } from "../middleware/multer.js";
 
const router = express.Router();

router.route("/register").post(singleUpload,register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/update").post(isAuthenticated,singleUpload,updateProfile);

export default router;
