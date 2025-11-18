// Make sure this code is ACTUALLY in your server.js file
// and that it is SAVED.
require('dotenv').config();
const express = require("express");
const app = express();
const router = require("./routes/auth.route.js");
const connectDB = require("./utils/db.js");

app.use(express.json());

app.use("/api/auth", router);

app.get("/", (req, res) => {
  res.status(200).send('welcome to amirs world');
});

const PORT = 4000;

// THIS IS THE MOST IMPORTANT PART!
// It must be here and not commented out.
connectDB().then(() => {
  app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});
});
