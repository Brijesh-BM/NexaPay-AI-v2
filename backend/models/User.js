const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

  name: {
    type: String,
    default: "",
  },

  email: {
    type: String,
    unique: true,
    sparse: true,
  },

  mobile: {
    type: String,
    unique: true,
    sparse: true,
  },

  password: {
    type: String,
  },

  bank: {
    type: String,
    default: "",
  },

  balance: {
    type: Number,
    default: 0,
  },

  profileImage: {
    type: String,
    default: "",
  },

  address: {
    type: String,
    default: "",
  },

  verified: {
    type: Boolean,
    default: false,
  },

  otp: {
    type: String,
    default: "",
  },

}, {
  timestamps: true,
});

module.exports = mongoose.model("User", UserSchema);