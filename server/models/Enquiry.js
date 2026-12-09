
const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    contactMethod: {
      type: String,
      required: [true, "Contact method is required"],
      trim: true,
    },

    propertyType: {
      type: String,
      required: [true, "Property type is required"],
      enum: ["Residential", "Commercial", "Industrial"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
