
const express = require("express");
const router = express.Router();
const Centre = require("../models/Centre");

const {
  protect,
  providerOnly
} = require("../middleware/authMiddleware");

// Add a new childcare centre
router.post("/add", protect, providerOnly, async (req, res) => {
  try {
    const {
      centreName,
      location,
      city,
      description,
      ageGroup,
      fees,
      phone
    } = req.body;

    if (
      !centreName ||
      !location ||
      !city ||
      !description ||
      !ageGroup ||
      fees === undefined ||
      !phone
    ) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const newCentre = new Centre({
      centreName,
      location,
      city,
      description,
      ageGroup,
      fees,
      phone,
      provider: req.user.id
    });

    await newCentre.save();

    res.status(201).json({
      message: "Childcare centre added successfully!",
      centre: newCentre
    });

  } catch (error) {
    console.error("Add Centre Error:", error);

    res.status(500).json({
      message: "Unable to add childcare centre",
      error: error.message
    });
  }
});

// Get only the logged-in provider's centres
router.get("/my", protect, providerOnly, async (req, res) => {
  try {
    const centres = await Centre.find({
      provider: req.user.id
    });

    res.status(200).json(centres);

  } catch (error) {
    console.error("Fetch Centres Error:", error);

    res.status(500).json({
      message: "Unable to fetch your childcare centres"
    });
  }
});

// Public route to view all childcare centres
router.get("/", async (req, res) => {
  try {
    const centres = await Centre.find().populate("provider", "name");

    res.status(200).json(centres);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch childcare centres"
    });
  }
});

module.exports = router;
