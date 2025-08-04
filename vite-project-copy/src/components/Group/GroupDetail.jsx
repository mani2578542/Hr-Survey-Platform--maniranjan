import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../../api/api";
import AuthContext from "../../context/AuthContext";
import EmployeeAdd from "../Employee/EmployeeAdd";
import EmployeeExcelUpload from "./EmployeeExcelUpload";
import EmployeeList from "../Employee/EmployeeList";

export default function GroupDetail() {
  const { token } = useContext(AuthContext);
  const { groupId } = useParams();
  const navigate = useNavigate();

  const [group, setGroup] = useState(null);
  const [groupInsight, setGroupInsight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async (isBackground = false) => {
    if (isBackground) setUpdating(true);
    else setLoading(true);
    setError(null);

    try {
      const groupDetail = await apiRequest(`/groups/${groupId}`, { token });
      const insightResponse = await apiRequest(`/groups/${groupId}/insight`, { token });

      setGroup(groupDetail);
      setGroupInsight(insightResponse.groupInsight || null);
    } catch (err) {
      setError("Failed to load group data");
    } finally {
      if (isBackground) setUpdating(false);
      else setLoading(false);
    }
  };

  useEffect(() => {
    if (token && groupId) {
      fetchData(false);
    }
  }, [token, groupId]);

  if (loading) {
    return (
      <div className="max-w-10xl mx-auto p-6 font-sans bg-gray-50 min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        <p className="text-gray-500 text-base m-0">Loading group details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto p-12 bg-white rounded-xl border border-red-200 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h3 className="text-red-600 text-2xl font-semibold mb-2">Error</h3>
        <p className="text-red-900 text-lg mb-6">{error}</p>
        <button
          className="bg-red-600 text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-red-700 transition"
          onClick={() => fetchData(false)}
        >
          Retry
        </button>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="max-w-xl mx-auto p-12 bg-white rounded-xl border border-gray-200 text-center">
        <div className="text-5xl mb-4">📁</div>
        <h3 className="text-gray-800 text-2xl font-semibold mb-2">Group Not Found</h3>
        <p className="text-gray-500 text-lg m-0">The requested group could not be found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-8xl mx-auto p-6 font-sans bg-gray-50 min-h-screen">
      <button
        onClick={() => navigate("/")}
        className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition"
      >
        ← Back to Dashboard
      </button>

      <div className="bg-white rounded-xl p-8 mb-6 border border-gray-200 shadow-sm">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-extrabold text-gray-900 m-0">{group.name}</h1>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 font-medium text-lg">Survey:</span>
            <span className="text-gray-900 font-semibold bg-gray-100 px-3 py-1 rounded-md text-lg">
              {group.Survey?.title || "No survey assigned"}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 mb-6 border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 flex items-center gap-3">
            Employees
            {updating && (
              <span className="flex items-center gap-2 text-gray-500 text-sm font-normal">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-500 rounded-full animate-spin"></div>
                Updating...
              </span>
            )}
          </h2>
          <div className="bg-blue-100 text-blue-900 px-3 py-1 rounded-full font-medium text-sm whitespace-nowrap">
            {group.Employees?.length || 0} employee{(group.Employees?.length || 0) !== 1 ? "s" : ""}
          </div>
        </div>

        <div className="flex gap-4 flex-wrap mb-6">
          <EmployeeAdd groupId={groupId} onAdd={() => fetchData(true)} />
          <EmployeeExcelUpload groupId={groupId} onUpload={() => fetchData(true)} />
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <EmployeeList employees={group.Employees} onAction={() => fetchData(true)} />
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
        <GroupInsight group={group} groupInsight={groupInsight} />
      </div>
    </div>
  );
}

function GroupInsight({ group, groupInsight }) {
  const employees = group.Employees || [];
  const allComplete = employees.length > 0 && employees.every((emp) => emp.surveyStatus === "complete");
  const completedCount = employees.filter((emp) => emp.surveyStatus === "complete").length;

  const [openEmployeeId, setOpenEmployeeId] = useState(null);
  const [showGroup, setShowGroup] = useState(false);

  const toggleEmployee = (id) => {
    setOpenEmployeeId((prev) => (prev === id ? null : id));
  };

  if (!allComplete) {
    return (
      <div>
        <div className="flex justify-between items-center flex-wrap mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Group Insights</h2>
        </div>
        <div className="flex items-start gap-4 p-6 bg-yellow-100 border border-yellow-400 rounded-lg">
          <div className="text-4xl flex-shrink-0">📊</div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-yellow-900 mb-2">Insights Pending</h3>
            <p className="text-lg text-yellow-800 mb-4">
              Group insights will be available after all employees complete their survey.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full overflow-hidden bg-yellow-300">
                <div
                  className="h-full bg-yellow-600 transition-all duration-300 ease-in-out"
                  style={{ width: `${employees.length > 0 ? (completedCount / employees.length) * 100 : 0}%` }}
                ></div>
              </div>
              <span className="text-yellow-900 font-medium text-sm whitespace-nowrap">
                {completedCount} of {employees.length} completed
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center flex-wrap mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Insights of {group.name}</h2>
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium text-sm whitespace-nowrap">
          ✅ Complete
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Individual Employee Insights */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Individual Insights</h3>
          <div className="flex flex-col gap-3">
            {employees.map((emp) => {
              const isOpen = openEmployeeId === emp.id;
              return (
                <div key={emp.id} className="border border-gray-300 rounded-lg shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleEmployee(emp.id)}
                    aria-expanded={isOpen}
                    aria-controls={`employee-insight-${emp.id}`}
                    className="flex justify-between items-center w-full bg-white px-5 py-3 cursor-pointer hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <span className="text-lg font-semibold text-gray-900">{emp.name}</span>
                    <svg
                      className={`w-5 h-5 text-gray-600 transform transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                  {isOpen && (
                    <div
                      id={`employee-insight-${emp.id}`}
                      className="p-5 bg-gray-100 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap"
                    >
                      {emp.EmployeeSurvey?.aiInsights || "No insight available"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Group-Level Insight with similar styling */}
         <h3 className="text-xl font-semibold text-gray-700 ">Group Insights</h3>
        {groupInsight && (
          
          <div className="border border-gray-300 rounded-lg shadow-sm overflow-hidden">
           
            <button
              onClick={() => setShowGroup(!showGroup)}
              aria-expanded={showGroup}
              aria-controls="group-insight"
              className="flex justify-between items-center w-full bg-white px-5 py-3 cursor-pointer hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="text-lg font-semibold text-gray-700">Group Analysis</span>
              <svg
                className={`w-5 h-5 text-gray-600 transform transition-transform duration-200 ${
                  showGroup ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>

            {showGroup && (
              <div
                id="group-insight"
                className="p-5 bg-gray-100 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap"
              >
                {typeof groupInsight === "string"
                  ? groupInsight
                  : JSON.stringify(groupInsight, null, 2)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
