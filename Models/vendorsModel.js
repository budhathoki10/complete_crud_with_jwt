const mongoose = require("mongoose");

const vendorsSchema = new mongoose.Schema({
  itemName: {
    type: String,
  },
  Description: {
    type: String,
  },
  vendors: [
    {
      vendorName: {
        type: String,
      },
      vendorPrice: {
        type: Number,
      },
    },
  ],
});

const vendorsdetails = mongoose.model("vendors", vendorsSchema);
module.exports = vendorsdetails;
