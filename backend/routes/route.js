// importing the required modules
import mainController from "../controllers/mainController.js"; //imported the whole controller as mainController and then used every export as a .variable
// import Product  from "../models/product.js"; //imported the product model
// import Cart from "../models/cart.js"; //imported the cart model

// we use {} because the path has multiple export functions

import express from "express"; //importing express to create a router
const router = express.Router();

// routes
router.get("/", mainController.homeController);

router.get("/login", mainController.loginController);

router.post("/products", mainController.addProducts);

router.get("/products", mainController.getAllProducts);

router.route('/cart').post(mainController.addToCart);
// router.post("/cart", mainController.addToCart);

router.get("/cart/:userId", mainController.getCart);

router.get("/admin", mainController.adminController);

export default router;
