import React, { useState, useEffect, useRef } from "react";
import { FiBell, FiCheck, FiTrash2 } from "react-icons/fi";
import { MdOutlineDashboard } from "react-icons/md";
import api from "../utils/api";
import { formatTime, formatDate } from "../utils/helpers";

const Header = ({ unreadCount, notifications, onMarkRead, onMarkAllRead, onRefresh }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    onMarkRead(id);
  };

  const handleMarkAllRead = async () => {
    await api.put("/notifications/read-all");
    onMarkAllRead();
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    await api.delete(`/notifications/${id}`);
    onRefresh();
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <MdOutlineDashboard className="text-white text-xl" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">DocDash</h1>
            <p className="text-xs text-gray-400">Document Dashboard</p>
          </div>
        </div>

        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            <FiBell className="text-gray-600 text-xl" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div>
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <p className="text-xs text-gray-400">{unreadCount} unread</p>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="text-xs text-primary hover:underline font-medium flex items-center gap-1"
                  >
                    <FiCheck className="text-sm" /> Mark all read
                  </button>
                )}
              </div>

              {/* List */}
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-10 text-center text-gray-400 text-sm">
                    No notifications yet
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n._id}
                      onClick={() => !n.read && handleMarkRead(n._id)}
                      className={`flex items-start gap-3 px-5 py-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors ${
                        !n.read ? "bg-blue-50" : ""
                      }`}
                    >
                      <div
                        className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                          n.read ? "bg-gray-200" : "bg-primary"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm ${
                            n.read ? "text-gray-500" : "text-gray-800 font-medium"
                          }`}
                        >
                          {n.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {formatDate(n.timestamp)} · {formatTime(n.timestamp)}
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleDelete(n._id, e)}
                        className="text-gray-300 hover:text-red-400 transition-colors"
                      >
                        <FiTrash2 className="text-sm" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {notifications.length > 0 && (
                <div className="px-5 py-3 text-center">
                  <span className="text-xs text-gray-400">
                    {notifications.length} total notification{notifications.length !== 1 ? "s" : ""}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
