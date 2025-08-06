import { getRegister, postRegister, getLogin, postLogin, getLogout } from "../controllers/authController.js";
import mainController from "../controllers/mainController.js";
import { getAdminLogin, postAdminLogin, getAdminDashboard, getLogout as adminLogout } from "../controllers/adminController.js";
import auth from '../middleware/auth.js';
import adminAuth from '../middleware/adminAuth.js';

import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
    if (req.cookies.token) {
        res.redirect("/home");
    } else {
        res.redirect("/login");
    }
});
router.get("/home", auth, mainController.homeController);

router.get("/register", getRegister);

router.post("/register", postRegister);

router.get("/login", getLogin);

router.post("/login", postLogin);

router.get("/logout", getLogout);

router.get("/products", auth, mainController.getAllProducts);

router.route('/cart').post(auth, mainController.addToCart);

router.get("/cart/:userId", auth, mainController.getCart);

router.get("/admin/login", getAdminLogin);

router.post("/admin/login", postAdminLogin);

router.get("/admin/logout", adminLogout);

router.get("/admin/:page", adminAuth, getAdminDashboard);
router.get("/admin/", adminAuth, getAdminDashboard);


export default router;
