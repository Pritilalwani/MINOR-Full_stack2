const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;

const clientOptions = {
  serverApi: {
    version: '1',
    strict: true,
    deprecationErrors: true,
  },
};

async function connectDB() {
  try {
    await mongoose.connect(uri, clientOptions);

    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.db.admin().command({ ping: 1 });
      console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } else {
      console.error("Connection failed: Mongoose is not ready.");
    }
  } catch (e) {
    console.error("Connection error:", e);
    process.exit(1);
  }
}


module.exports = { connectDB };
