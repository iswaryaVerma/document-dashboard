const Document = require("../models/Document");
const Notification = require("../models/Notification");
const path = require("path");
const fs = require("fs");

// Upload documents
exports.uploadDocuments = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const docs = await Promise.all(
      req.files.map((file) =>
        Document.create({
          filename: file.filename,
          originalName: file.originalname,
          size: file.size,
          status: "complete",
          path: file.path,
          mimetype: file.mimetype,
        })
      )
    );

    // Smart notification: different message if >3 files
    const count = req.files.length;
    const message =
      count > 3
        ? `${count} files uploaded successfully (batch processed in background)`
        : count === 1
        ? `"${req.files[0].originalname}" uploaded successfully`
        : `${count} files uploaded successfully`;

    const notification = await Notification.create({
      message,
      type: "success",
    });

    // Emit real-time Socket.IO event
    const io = req.app.get("io");
    io.emit("uploadComplete", {
      message,
      count,
      notification,
    });

    res.status(201).json({ documents: docs, notification });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Get all documents
exports.getDocuments = async (req, res) => {
  try {
    const docs = await Document.find().sort({ uploadDate: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a document
exports.deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    // Remove file from disk
    if (fs.existsSync(doc.path)) {
      fs.unlinkSync(doc.path);
    }

    await doc.deleteOne();
    res.json({ message: "Document deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Download a document
exports.downloadDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    const filePath = path.resolve(doc.path);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File not found on disk" });
    }

    res.download(filePath, doc.originalName);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
