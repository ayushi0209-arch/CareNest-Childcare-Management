
const mongoose = require("mongoose");

const centreSchema = new mongoose.Schema(
  {
    centreName: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true
    },

    city: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    ageGroup: {
      type: String,
      required: true
    },

    fees: {
      type: Number,
      required: true,
      min: 0
    },

    phone: {
      type: String,
      required: true
    },

    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Centre", centreSchema);
