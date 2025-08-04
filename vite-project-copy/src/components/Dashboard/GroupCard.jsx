import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { apiRequest } from "../../api/api";

export default function EmployeeAdd({ groupId, onAdd }) {
  const { token } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    try {
      await apiRequest(`/employees/group/${groupId}`, {
        method: "POST",
        token,
        body: form,
      });
      setForm({ name: "", email: "" });
      onAdd();
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="bg-white border border-gray-200 shadow p-6 rounded-lg max-w-xl mt-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Employee</h3>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Name Field */}
        <div className="flex flex-col">
          <label htmlFor="employee-name" className="text-sm font-medium text-gray-700 mb-1">
            Employee Name *
          </label>
          <input
            id="employee-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter employee full name"
            required
            disabled={isLoading}
            className={`px-4 py-3 rounded-md border-2 outline-none transition duration-200
              ${error && !form.name ? "border-red-500" : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"}
              bg-white text-sm`}
          />
        </div>

        {/* Email Field */}
        <div className="flex flex-col">
          <label htmlFor="employee-email" className="text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <input
            id="employee-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter employee email address"
            required
            disabled={isLoading}
            className={`px-4 py-3 rounded-md border-2 outline-none transition duration-200
              ${error && !form.email ? "border-red-500" : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"}
              bg-white text-sm`}
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`inline-flex items-center justify-center min-w-[100px] px-5 py-3 rounded-md text-sm font-medium text-white transition
              ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {isLoading && (
              <div
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                style={{ animation: "spin 1s linear infinite" }}
              ></div>
            )}
            {isLoading ? "Adding..." : "Add Employee"}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-2 p-3 rounded-md bg-red-50 border border-red-200 text-red-600 text-sm font-medium">
            <strong>Error:</strong> {error}
          </div>
        )}
      </form>
    </div>
  );
}
