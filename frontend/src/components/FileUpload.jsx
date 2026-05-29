import React, { useState, useRef } from "react";
import { FiUploadCloud, FiFile, FiX, FiCheckCircle } from "react-icons/fi";
import api from "../utils/api";
import { formatFileSize } from "../utils/helpers";

const FileUpload = ({ onUploadSuccess }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [progress, setProgress] = useState({});
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const newFiles = fileArray.map((file) => ({
      file,
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      status: "pending",
    }));
    setSelectedFiles((prev) => [...prev, ...newFiles]);
  };

  const handleInputChange = (e) => handleFiles(e.target.files);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (id) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== id));
    setProgress((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;
    setUploading(true);

    const formData = new FormData();
    selectedFiles.forEach(({ file }) => formData.append("files", file));

    // Set all to uploading
    setSelectedFiles((prev) =>
      prev.map((f) => ({ ...f, status: "uploading" }))
    );

    try {
      await api.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => {
          const percent = Math.round((event.loaded * 100) / event.total);
          // Apply progress to all files
          setSelectedFiles((prev) =>
            prev.map((f) => ({ ...f, progress: percent }))
          );
        },
      });

      setSelectedFiles((prev) =>
        prev.map((f) => ({ ...f, status: "complete", progress: 100 }))
      );

      setTimeout(() => {
        setSelectedFiles([]);
        setProgress({});
        if (onUploadSuccess) onUploadSuccess();
      }, 1500);
    } catch (err) {
      setSelectedFiles((prev) =>
        prev.map((f) => ({ ...f, status: "error" }))
      );
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload Documents</h2>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          dragOver
            ? "border-primary bg-blue-50"
            : "border-gray-200 hover:border-primary hover:bg-blue-50"
        }`}
      >
        <FiUploadCloud
          className={`mx-auto text-4xl mb-3 ${dragOver ? "text-primary" : "text-gray-300"}`}
        />
        <p className="text-gray-600 font-medium">
          Drag & drop files here, or{" "}
          <span className="text-primary">browse</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Supports PDF, Word, Excel, Images, Text
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleInputChange}
          className="hidden"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.gif"
        />
      </div>

      {/* File List */}
      {selectedFiles.length > 0 && (
        <div className="mt-5 space-y-3">
          {selectedFiles.length > 3 && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 rounded-lg px-4 py-2.5 text-sm">
              <span>⚡</span>
              <span>
                Upload in progress — processing {selectedFiles.length} files in background
              </span>
            </div>
          )}

          {selectedFiles.map((f) => (
            <div
              key={f.id}
              className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
            >
              <div className="text-2xl">
                {f.status === "complete" ? (
                  <FiCheckCircle className="text-green-500" />
                ) : (
                  <FiFile className="text-primary" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {f.name}
                  </p>
                  <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                    {formatFileSize(f.size)}
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="mt-1.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">
                      {f.status === "complete"
                        ? "Completed 100%"
                        : f.status === "uploading"
                        ? `Uploading ${f.progress || 0}%`
                        : f.status === "error"
                        ? "Failed"
                        : "Ready"}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        f.status === "complete"
                          ? "bg-green-500"
                          : f.status === "error"
                          ? "bg-red-500"
                          : f.status === "uploading"
                          ? "bg-primary progress-pulse"
                          : "bg-gray-300"
                      }`}
                      style={{ width: `${f.progress || 0}%` }}
                    />
                  </div>
                </div>
              </div>
              {f.status !== "uploading" && f.status !== "complete" && (
                <button
                  onClick={() => removeFile(f.id)}
                  className="text-gray-300 hover:text-red-400 transition-colors"
                >
                  <FiX />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      {selectedFiles.length > 0 && !uploading && (
        <button
          onClick={handleUpload}
          className="mt-5 w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <FiUploadCloud />
          Upload {selectedFiles.length} file{selectedFiles.length !== 1 ? "s" : ""}
        </button>
      )}

      {uploading && (
        <div className="mt-5 w-full bg-blue-100 text-primary py-3 rounded-xl font-semibold text-center">
          Uploading...
        </div>
      )}
    </div>
  );
};

export default FileUpload;
