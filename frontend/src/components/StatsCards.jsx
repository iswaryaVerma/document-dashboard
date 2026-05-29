import React from "react";
import { FiFile, FiHardDrive, FiCheckCircle, FiUpload } from "react-icons/fi";
import { formatFileSize } from "../utils/helpers";

const StatsCards = ({ documents }) => {
  const totalSize = documents.reduce((acc, doc) => acc + doc.size, 0);
  const completed = documents.filter((d) => d.status === "complete").length;

  const today = new Date().toDateString();
  const todayUploads = documents.filter(
    (d) => new Date(d.uploadDate).toDateString() === today
  ).length;

  const stats = [
    {
      label: "Total Documents",
      value: documents.length,
      icon: <FiFile />,
      color: "bg-blue-50 text-primary",
    },
    {
      label: "Total Size",
      value: formatFileSize(totalSize),
      icon: <FiHardDrive />,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Completed",
      value: completed,
      icon: <FiCheckCircle />,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Uploaded Today",
      value: todayUploads,
      icon: <FiUpload />,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4"
        >
          <div className={`p-3 rounded-xl text-xl ${stat.color}`}>
            {stat.icon}
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
