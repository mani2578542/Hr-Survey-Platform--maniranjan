import React, { useContext, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { apiRequest } from "../../api/api";

export default function EmployeeAdd({ groupId, onAdd }) {
  const { token } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await apiRequest(`/employees/group/${groupId}`, {
        method: "POST",
        token,
        body: form,
      });
      setForm({ name: "", email: "" });
      onAdd();
      setError(""); // Clear error on successful add
    } catch (err) {
      setError(err.message || "Failed to add employee."); // Provide a generic message if err.message is empty
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-row flex-wrap items-center gap-3 p-4 my-5 border border-gray-300 rounded-lg w-full"
    >
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Employee Name"
        required
        className="p-2.5 border border-gray-300 rounded-md text-base flex-1 min-w-[180px] box-border"
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Employee Email"
        required
        className="p-2.5 border border-gray-300 rounded-md text-base flex-1 min-w-[180px] box-border"
      />
      <button
        type="submit"
        className="bg-green-600 text-white rounded-md px-5 py-2.5 text-base cursor-pointer transition-colors duration-300 hover:bg-green-700 whitespace-nowrap"
      >
        Add Employee
      </button>
      {error && (
        <span className="text-red-600 text-sm w-full text-center mt-1">
          {error}
        </span>
      )}
    </form>
  );
}
