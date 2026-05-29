const express = require("express");
const router = express.Router();
const upload = require("../controllers/multerConfig");
const {
  uploadDocuments,
  getDocuments,
  deleteDocument,
  downloadDocument,
} = require("../controllers/documentController");

router.post("/upload", upload.array("files"), uploadDocuments);
router.get("/", getDocuments);
router.delete("/:id", deleteDocument);
router.get("/download/:id", downloadDocument);

module.exports = router;
