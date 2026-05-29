const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  size: { type: Number, required: true },
  uploadDate: { type: Date, default: Date.now },
  status: { type: String, default: "complete" },
  path: { type: String, required: true },
  mimetype: { type: String },
});

module.exports = mongoose.model("Document", documentSchema);
