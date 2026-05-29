import React, { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import FileUpload from "./components/FileUpload";
import DocumentTable from "./components/DocumentTable";
import StatsCards from "./components/StatsCards";
import Toast from "./components/Toast";
import { useSocket } from "./hooks/useSocket";
import api from "./utils/api";
import { formatTime } from "./utils/helpers";

let toastId = 0;

function App() {
  const [documents, setDocuments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(true);

  const addToast = (message, type = "success") => {
    const id = ++toastId;
    const time = formatTime(new Date());
    setToasts((prev) => [...prev, { id, message, type, time }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchDocuments = useCallback(async () => {
    try {
      const res = await api.get("/documents");
      setDocuments(res.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
      const unread = res.data.filter((n) => !n.read).length;
      setUnreadCount(unread);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    Promise.all([fetchDocuments(), fetchNotifications()]).finally(() =>
      setLoading(false)
    );
  }, []);

  // Socket.IO: handle real-time upload complete
  useSocket((data) => {
    addToast(data.message, "success");
    fetchDocuments();
    fetchNotifications();
  });

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        unreadCount={unreadCount}
        notifications={notifications}
        onMarkRead={handleMarkRead}
        onMarkAllRead={handleMarkAllRead}
        onRefresh={fetchNotifications}
      />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Page Title */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-400 text-sm mt-1">
            Upload, manage, and track your documents
          </p>
        </div>

        {/* Stats */}
        <StatsCards documents={documents} />

        {/* Upload Section */}
        <FileUpload onUploadSuccess={() => {
          fetchDocuments();
          fetchNotifications();
        }} />

        {/* Documents Table */}
        {loading ? (
          <div className="bg-white rounded-2xl shadow-sm p-16 text-center text-gray-400">
            Loading documents...
          </div>
        ) : (
          <DocumentTable
            documents={documents}
            onRefresh={fetchDocuments}
          />
        )}
      </main>

      {/* Toast Notifications */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;
