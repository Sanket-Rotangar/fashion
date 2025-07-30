import mongoose from "mongoose";
// {userId, email}
const userSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  email: {
    type: String,
    required: true,
  }
});

export default mongoose.model("User", userSchema);
