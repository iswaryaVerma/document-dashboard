import React, { useState } from "react";
import {
  FiDownload, FiTrash2, FiSearch, FiFile,
} from "react-icons/fi";
import api from "../utils/api";
import { formatFileSize, formatDate, getFileIcon } from "../utils/helpers";

const DocumentTable = ({ documents, onRefresh }) => {
  const [search, setSearch] = useState("");
  const [deleting, setDeleting] = useState(null);

  const filtered = documents.filter((doc) =>
    doc.originalName?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDownload = (doc) => {
    window.open(`/api/documents/download/${doc._id}`, "_blank");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this document?")) return;
    setDeleting(id);
    try {
      await api.delete(`/documents/${id}`);
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-6 py-5 border-b border-gray-100">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Documents</h2>
          <p className="text-sm text-gray-400">{documents.length} file{documents.length !== 1 ? "s" : ""} total</p>
        </div>
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <FiFile className="mx-auto text-4xl mb-3 text-gray-200" />
            <p className="text-sm">
              {search ? "No documents match your search" : "No documents uploaded yet"}
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((doc) => (
                <tr key={doc._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">
                        {getFileIcon(doc.originalName, doc.mimetype)}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-gray-800 truncate max-w-[200px]">
                          {doc.originalName}
                        </p>
                        <p className="text-xs text-gray-400">{doc.mimetype}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {formatFileSize(doc.size)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {formatDate(doc.uploadDate)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        doc.status === "complete"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          doc.status === "complete" ? "bg-green-500" : "bg-yellow-500"
                        }`}
                      />
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDownload(doc)}
                        className="p-2 text-primary hover:bg-blue-50 rounded-lg transition-colors"
                        title="Download"
                      >
                        <FiDownload className="text-sm" />
                      </button>
                      <button
                        onClick={() => handleDelete(doc._id)}
                        disabled={deleting === doc._id}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <FiTrash2 className="text-sm" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DocumentTable;
