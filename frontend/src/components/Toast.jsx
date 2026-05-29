import React, { useEffect } from "react";
import { FiCheckCircle, FiInfo, FiAlertTriangle, FiX } from "react-icons/fi";

const icons = {
  success: <FiCheckCircle className="text-green-500 text-xl" />,
  info: <FiInfo className="text-blue-500 text-xl" />,
  warning: <FiAlertTriangle className="text-yellow-500 text-xl" />,
};

const Toast = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-enter flex items-start gap-3 bg-white shadow-lg rounded-xl p-4 min-w-[280px] max-w-sm border border-gray-100"
        >
          <div className="mt-0.5">{icons[toast.type] || icons.info}</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800">{toast.message}</p>
            <p className="text-xs text-gray-400 mt-0.5">{toast.time}</p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-gray-400 hover:text-gray-600"
          >
            <FiX />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;
