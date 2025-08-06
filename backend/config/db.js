import mongoose from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/khushburotangar")
.then(() => console.log('MongoDB connected...'))
.catch(err => console.error(err));

export default mongoose; 