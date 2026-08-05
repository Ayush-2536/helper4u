const mongoose = require("mongoose");

const HelperSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },

  category: {
    type: String,
    required: true,
    enum: [
      "Maid",
      "Cook",
      "Babysitter",
      "Nanny",
      "Caregiver",
      "Driver",
    ],
  },

  avatar: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
  },

  experienceYears: {
    type: Number,
    required: true,
    default: 1,
  },

  skills: [
    {
      type: String,
    },
  ],

  // Billing
  perMinuteRate: {
    type: Number,
    required: true,
    default: 2.5,
  },

  hourlyRate: {
    type: Number,
    required: true,
    default: 150,
  },

  monthlyRate: {
    type: Number,
    required: true,
    default: 8000,
  },

  shiftType: {
    type: String,
    enum: [
      "Express (Per Minute)",
      "4 Hours",
      "8 Hours",
      "10 Hours",
      "24 Hours Live-In",
    ],
    default: "8 Hours",
  },

  isVerified: {
    type: Boolean,
    default: false,
  },

  verificationStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },

  // Existing document
  documentUrl: {
    type: String,
    default: "",
  },

  // New Verification Documents
  aadhaarFront: {
    type: String,
    default: "",
  },

  aadhaarBack: {
    type: String,
    default: "",
  },

  selfie: {
    type: String,
    default: "",
  },

  experienceCertificate: {
    type: String,
    default: "",
  },

  policeVerification: {
    type: String,
    default: "",
  },

  availability: {
    type: String,
    enum: ["Available", "Busy", "On Leave"],
    default: "Available",
  },

  rating: {
    type: Number,
    default: 4.8,
  },

  reviewCount: {
    type: Number,
    default: 12,
  },

  completedJobsCount: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Helper", HelperSchema);
