export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatTime = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getFileIcon = (filename, mimetype) => {
  if (mimetype === "application/pdf" || filename?.endsWith(".pdf")) return "📄";
  if (mimetype?.includes("image")) return "🖼️";
  if (mimetype?.includes("word")) return "📝";
  if (mimetype?.includes("excel") || mimetype?.includes("spreadsheet")) return "📊";
  if (mimetype?.includes("text")) return "📃";
  return "📁";
};
