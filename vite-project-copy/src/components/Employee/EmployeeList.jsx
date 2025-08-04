import React, { useContext, useEffect, useRef, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { apiRequest } from "../../api/api";
import EmployeeInsightModal from "./EmployeeInsightModal";
import { toast } from "react-toastify";

export default function EmployeeList({ employees = [], onAction }) {
  const { token } = useContext(AuthContext);
  const [insight, setInsight] = useState(null);

  const prevEmployeesRef = useRef([]);
  const isFirstRender = useRef(true); // 🛠️ This skips toast on first load

  useEffect(() => {
    const prevEmployees = prevEmployeesRef.current;

    if (isFirstRender.current) {
      // 🚫 Skip first render
      isFirstRender.current = false;
    } else if (employees.length > prevEmployees.length) {
      const newEmp = employees.find(
        (emp) => !prevEmployees.some((prev) => prev.id === emp.id)
      );
      if (newEmp) {
        toast.success(`New employee "${newEmp.name}" added successfully`);
      }
    }

    prevEmployeesRef.current = employees;
  }, [employees]);

  async function sendSurveyLink(emp) {
    try {
      await apiRequest(`/dashboard/send-survey-link/${emp.id}`, {
        method: "POST",
        token,
      });
      toast.success(`Survey link sent to ${emp.name}`);
      onAction(); // refresh list
    } catch (err) {
      toast.error("Failed to send survey link");
    }
  }

  function viewInsight(emp) {
    let aiInsight = "";
    if (emp.EmployeeSurvey && emp.EmployeeSurvey.aiInsights) {
      aiInsight = emp.EmployeeSurvey.aiInsights;
    } else if (
      Array.isArray(emp.EmployeeSurvey) &&
      emp.EmployeeSurvey[0]?.aiInsights
    ) {
      aiInsight = emp.EmployeeSurvey[0].aiInsights;
    }
    setInsight(aiInsight || "No insight available.");
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Employee Surveys</h2>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => {
              const surveyStatus = emp.surveyStatus?.toLowerCase();
              const hasInsight =
                (emp.EmployeeSurvey && emp.EmployeeSurvey.aiInsights) ||
                (Array.isArray(emp.EmployeeSurvey) &&
                  emp.EmployeeSurvey[0]?.aiInsights);

              return (
                <tr
                  key={emp.id}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="py-3 px-4">{emp.name}</td>
                  <td className="py-3 px-4">{emp.email}</td>
                  <td className="py-3 px-4 capitalize">
                    {surveyStatus === "complete" ? (
                      <span className="text-green-600 font-semibold">Complete</span>
                    ) : (
                      <span className="text-yellow-600 font-semibold">Pending</span>
                    )}
                  </td>
                  <td className="py-3 px-4 space-x-2">
                    {!hasInsight && surveyStatus === "pending" && (
                      <button
                        onClick={() => sendSurveyLink(emp)}
                        className="px-3 py-1 rounded text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
                      >
                        Send Survey
                      </button>
                    )}
                    {hasInsight ? (
                      <button
                        onClick={() => viewInsight(emp)}
                        className="px-3 py-1 bg-green-600 text-white rounded text-sm font-medium hover:bg-green-700 transition-colors duration-200"
                      >
                        View Insight
                      </button>
                    ) : (
                      surveyStatus === "complete" && (
                        <span className="text-gray-500 text-sm">Awaiting Insight</span>
                      )
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {insight && (
        <EmployeeInsightModal
          insight={insight}
          onClose={() => setInsight(null)}
        />
      )}
    </div>
  );
}





