import mongoose from "mongoose"; // Import mongoose for database connection

mongoose.connect("mongodb://127.0.0.1:27017/khushburotangar")
.then(() => console.log('MongoDB connected...'))
.catch(err => console.error(err));

export default mongoose; // Export the mongoose instance for use in other files