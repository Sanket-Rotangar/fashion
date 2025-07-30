import { get } from "mongoose";
import Cart from "../models/cart.js";
import Product from "../models/product.js";

//Home Controller
export const homeController = (req, res) => {
  res.redirect("/products");
};

// Login Controller
export const loginController = (req, res) => {
  res.render("login.ejs");
};

// Add Products to display on home page
export const addProducts = async (req, res) => {
  const products = req.body;
  await Product.insertMany(products);
  res.render("index", { data: products });
};

// Get All Products on home page
export const getAllProducts = async (req, res) => {
  const products = await Product.find();
  console.log("Products fetched:", products.length);
  // res.json(products);
  res.render("index", { data: products });
};

// Add products to Cart
export const addToCart = async (req, res) => {
  console.log("Adding product to cart");
  const { userId, products } = req.body;
  console.log("User ID:", userId);
  console.log("Products:", products);
  const id = products.find((p) => p.productId).productId; // Assuming products is an array of objects with productId
  const quantity = products.find((p) => p.quantity).quantity || 1; // Default to 1 if quantity is not provided

  // console.log("Product ID:", id);
  // console.log("Quantity:", quantity);
  let cart = await Cart.findOne({ userId });

  if (!cart) {
    // read it as if no user and cart exists, create a new one
    cart = new Cart({
      userId: userId,
      products: [{ productId: id, quantity }],
    });
    await cart.save(); // ✅ Save immediately if new cart created
    console.log("New cart created for user:", userId);
    return res
      .status(200)
      .json({ message: "Product added to cart successfully!" });
  } else {
    //here we check if the product already exists in the cart
    const existingProduct = cart.products.find(
      (p) => p.productId.toString() === id.toString().trim()
    );
    if (existingProduct) {
      // if it exists, update the quantity
      existingProduct.quantity += quantity;
    } else {
      // if it doesn't exist, add the new product, because earlier we had checked if the user exists.
      cart.products.push({ productId: id, quantity: 1 });
    }
  }
  await cart.save(); //save the cart
  res.status(200).json({ message: "Product added to cart successfully!" });
};

export const getCart = async (req, res) => {
  // fetch cart for the defined user 
  // show the items 
  // add quantity and show total price
  // pass the data to checkout page
  // if checkout is successful, clear the cart
  // if checkout fails, show error message and dont clear the cart

  const userId = req.params.userId;
  const data = await Cart.findOne({ userId }).populate("products.productId");
  // populate will replace the productId in 'products' array with the actual product document from the 'Product' model.
  // console.log("Cart data for the user:", data.products.length);
  // data = cart>products object |  data.products = product object
  // console.log("prodData:", data.products, "userId:", userId, "cartData:", data);
  res.render("Cart", { prodData: data.products, userId: userId, cartData: data });
}

// Admin Controller
export const adminController = (req, res) => {
  res.send("Admin Page");
};

// Exporting all controllers
const mainController = {
  homeController,
  loginController,
  addProducts,
  getAllProducts,
  addToCart,
  getCart,
  adminController
};

export default mainController;
