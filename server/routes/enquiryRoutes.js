
const express = require("express");
const router = express.Router();

const Enquiry = require("../models/Enquiry");

// POST - Submit Site Visit Request
router.post("/", async (req, res) => {
  try {
    const { name, contactMethod, propertyType } = req.body;

    // Check required fields
    if (!name || !contactMethod || !propertyType) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Validate contact method
    const contact = contactMethod.trim();

    const isEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    const isPhone =
      /^\+?[0-9\s()-]{10,20}$/.test(contact);

    if (!isEmail && !isPhone) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email or phone number",
      });
    }

    // Validate property type
    const allowedTypes = [
      "Residential",
      "Commercial",
      "Industrial",
    ];

    if (!allowedTypes.includes(propertyType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property type",
      });
    }

    // Save enquiry in MongoDB
    const newEnquiry = await Enquiry.create({
      name: name.trim(),
      contactMethod: contact,
      propertyType,
    });

    return res.status(201).json({
      success: true,
      message: "Site visit request submitted successfully",
      enquiry: newEnquiry,
    });

  } catch (error) {
    console.error("Enquiry Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to submit request. Please try again later.",
    });
  }
});

module.exports = router;
