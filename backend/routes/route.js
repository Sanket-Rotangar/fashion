// importing the required modules
import mainController from "../controllers/mainController.js"; //imported the whole controller as mainController and then used every export as a .variable
import adminController from "../controllers/adminController.js"; //imported the whole controller as adminController and then used every export as a .variable

// we use {} because the path has multiple export functions

import express from "express"; //importing express to create a router
const router = express.Router();

// index page routes
router.get("/", mainController.homeController);

router.get("/login", mainController.loginController);

router.post("/products", mainController.addProducts);

router.get("/products", mainController.getAllProducts);

router.route('/cart').post(mainController.addToCart);  //another way of writing the route
// router.post("/cart", mainController.addToCart);

router.get("/cart/:userId", mainController.getCart);


// admin page routes

router.get("/admin", adminController.adminPage);

// router.get("/admin/products", adminController.getAllProductsAdmin);

router.get("/admin/:page", adminController.adminPage);


export default router;
