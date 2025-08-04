import React, { useContext, useRef, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { apiRequest } from "../../api/api";

export default function EmployeeExcelUpload({ groupId, onUpload }) {
  const { token } = useContext(AuthContext);
  const fileInput = useRef();
  const [error, setError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setError("");
    setUploadSuccess(false);

    const formData = new FormData();
    formData.append("file", file);

    try {
      await apiRequest(`/employees/group/${groupId}/upload`, {
        method: "POST",
        token,
        formData,
      });
      onUpload();
      setError("");
      setUploadSuccess(true);
      if (fileInput.current) {
        fileInput.current.value = "";
      }
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  }

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith(".xlsx") || file.name.endsWith(".csv")) {
        const fakeEvent = { target: { files: [file] } };
        handleFile(fakeEvent);
      } else {
        setError("Please upload only .xlsx or .csv files");
      }
    }
  };

  const triggerFileInput = () => {
    if (fileInput.current && !isUploading) {
      fileInput.current.click();
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-300 p-6 shadow-sm font-sans w-full">
      {/* Header */}
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-2">
          <svg width="20" height="20" fill="#3b82f6" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
          Bulk Employee Upload
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          Upload an Excel file (.xlsx) or CSV file with employee data. Required columns:{" "}
          <strong>name</strong> and <strong>email</strong>
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 rounded-lg px-5 py-8 text-center cursor-pointer transition-all relative ${
          dragActive ? "bg-blue-50 border-blue-500" : "bg-slate-50 border-slate-300"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <input
          type="file"
          accept=".xlsx,.csv"
          ref={fileInput}
          onChange={handleFile}
          className="hidden"
          disabled={isUploading}
        />

        {/* Upload Icon */}
        <div
          className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors ${
            dragActive ? "bg-blue-500" : "bg-gray-200"
          }`}
        >
          {isUploading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg
              width="24"
              height="24"
              fill={dragActive ? "white" : "#64748b"}
              viewBox="0 0 24 24"
            >
              <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z M12,12L16,16H13.5V19H10.5V16H8L12,12Z" />
            </svg>
          )}
        </div>

        <p
          className={`text-base font-medium ${
            dragActive ? "text-blue-600" : "text-gray-800"
          } mb-1`}
        >
          {isUploading
            ? "Uploading..."
            : dragActive
            ? "Drop your file here"
            : "Choose file or drag and drop"}
        </p>
        <p className="text-sm text-slate-500">
          {isUploading
            ? "Please wait while we process your file"
            : "Supports .xlsx and .csv files up to 10MB"}
        </p>

        {/* Upload Progress Indicator */}
        {isUploading && (
          <div className="w-full h-1 bg-gray-200 rounded mt-4 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse" />
          </div>
        )}
      </div>

      {/* File Format Guide */}
      <div className="mt-5 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" />
          </svg>
          File Format Requirements
        </h4>
        <div className="text-xs text-blue-900 leading-relaxed">
          <p className="mb-1">• <strong>Column A:</strong> name (Employee full name)</p>
          <p>• <strong>Column B:</strong> email (Valid email address)</p>
        </div>
      </div>

      {/* Success Message */}
      {uploadSuccess && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2 text-sm font-medium">
          <svg width="20" height="20" fill="#16a34a" viewBox="0 0 24 24">
            <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M11,16.5L6.5,12L7.91,10.59L11,13.67L16.59,8.09L18,9.5L11,16.5Z" />
          </svg>
          File uploaded successfully! Employees have been added to the group.
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2 text-sm font-medium">
          <svg width="20" height="20" fill="#dc2626" viewBox="0 0 24 24">
            <path d="M12,2L13.09,8.26L22,9L13.09,9.74L12,16L10.91,9.74L2,9L10.91,8.26L12,2M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
}
