const mongoose = require("mongoose");

const URI = process.env.MONGODB_URL;

const connectDB = async () => {
    try {
        await mongoose.connect(URI);
        console.log("connection succeed");
        
    } catch (error) {
        console.error("error in connecting to db");
        process.exit(1);
    }
}

module.exports = connectDB;  