import mongoose from "mongoose";
// {brand, productName, description, price, image, category, rating}
const productSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: true,
  },
  productName: {
    type: String,
    required: true,
  },
  description : {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
  },
});

export default mongoose.model("Product", productSchema);
 
