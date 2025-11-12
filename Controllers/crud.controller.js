const vendorsdetails = require("../Models/vendorsModel");

const CreateVendor = async (req, res) => {
  try {
    const newvendors = new vendorsdetails(req.body);
    await newvendors.save();
    res.status(200).json({
      success: true,
      message: "saved successfully",
      data: newvendors,
    });
  } catch (error) {
    return res.status(500).json({
      success: true,
      message: "internal server errorss",
      data: null,
    });
  }
};

const readVendors = async (req, res) => {
  try {
    const filter = req.query || {};
    const allvendors = await vendorsdetails.find(filter);
    if (allvendors.length === 0) {
      return res.status(404).json({
        success: false,
        message: "no data found",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "data fetched successfully",
      data: allvendors,
    });
  } catch (error) {
    return res.status(500).json({
      success: true,
      message: "internal server errorss",
      data: null,
    });
  }
};

const updateVendor = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedvendor = await vendorsdetails.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updatedvendor) {
      return res.status(404).json({
        success: false,
        message: "vendor not found",
        data: null,
      });
    }
    await updatedvendor.save();
    res.status(200).json({
      success: true,
      message: "vendor updated successfully",
      data: updatedvendor,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
      data: null,
    });
  }
};

const deletedVendor = async (req, res) => {
  const id = req.params.id;
  try {
    const deletedvendor = await vendorsdetails.findByIdAndDelete(id);
    if (!deletedvendor) {
      return res.status(404).json({
        success: false,
        message: "vendor not found",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "vendor deleted successfully",
      data: deletedvendor,
    });
  } catch (error) {}
};
module.exports = { CreateVendor, readVendors, updateVendor, deletedVendor };
