const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI || process.env.MONGO_URL;
  if (!uri) {
    throw new Error(".env faylida MONGO_URI kerak");
  }
  await mongoose.connect(uri);
  console.log("MongoDB is connected:", mongoose.connection.name);
};

module.exports = connectDB;
