const { register, login } = require("../Controllers/loginSignup.Controller");
const {
  CreateVendor,
  readVendors,
  updateVendor,
  deletedVendor,
} = require("../Controllers/crud.controller");
const express = require("express");
const auth = require("../Middleware/auth.middleware");
const router = express.Router();
router.post("/Userregister", register);
router.post("/Userlogin", login);

router.post("/createvendor", auth, CreateVendor);
router.get("/readVendors", auth, readVendors);
router.put("/updateVendor/:id", auth, updateVendor);
router.put("/deletedVendor/:id", auth, deletedVendor);

module.exports = router;
