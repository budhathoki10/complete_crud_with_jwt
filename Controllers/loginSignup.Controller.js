const jwt = require("jsonwebtoken");
const vendorsdetails = require("../Models/vendorsModel");
const userdetails = require("../Models/userModels");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const exiatinguser = await userdetails.findOne({ email: email });
    if (exiatinguser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
        data: null,
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    const newuser = new userdetails({
      email: email,
      password: hashedpassword,
    });
    await newuser.save();
    res.status(201).json({
      success: true,
      message: "Request processed successfully",
      data: newuser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
      data: null,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userdetails.findOne({ email: email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "could not find this email",
        data: null,
      });
    }
    const checkpassword = await bcrypt.compare(password, user.password);
    if (!checkpassword) {
      return res.status(400).json({
        success: false,
        message: "incorrect password",
        data: null,
      });
    }

    const accessToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.SECRET_KEY,
      { expiresIn: "10d" }
    );

    res
      .status(200)
      .cookie("token", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
        maxAge: 10 * 24 * 60 * 60 * 1000,
      })
      .json({
        success: true,
        message: "User logged in successfully",
        data: accessToken,
      });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
      data: null,
    });
  }
};
module.exports = { register, login };
