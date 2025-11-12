const userdetails = require("../Models/userModels");
const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No token provided",
        data: null,
      });
    }
    const verify = jwt.verify(token, process.env.SECRET_KEY);
    const userdata = await userdetails.findById(verify?.id);
    if (!userdata) {
      return res.status(401).json({
        success: false,
        message: "invalid token",
        data: null,
      });
    }
    console.log("hellos");
    req.user = userdata;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server errorss",
      data: null,
    });
  }
};
module.exports = auth;
