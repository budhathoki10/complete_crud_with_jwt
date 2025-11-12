const express = require("express");
const app = express();
const PORT = 3000;
const mongoose = require("mongoose");
const Cookieparser = require("cookie-parser");
const userRoute = require("./router/user.route");
require("dotenv").config();
app.use(express.json());
app.use(Cookieparser());
mongoose.connect("mongodb://localhost:27017/logical").then(() => {
  console.log("sucessfully connect to mongodb");
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api", userRoute);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
