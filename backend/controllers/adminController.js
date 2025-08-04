import Product from "../models/product.js";


// Admin Controller
export const adminPage = (req, res) => {
  const page = req.params.page;
  res.render("admin/Admin", { page });
};


export const getAllProductsAdmin = async (req, res) => {
  const products = await Product.find();
  console.log("Products fetched:", products.length);
  console.log(products);
  res.render("admin/products", { data: products }); 
};

const adminController = {
    adminPage,
    getAllProductsAdmin,
}

export default adminController; 