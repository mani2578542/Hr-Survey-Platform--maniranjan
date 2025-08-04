import React, { useState, useEffect, useContext } from "react";
import { apiRequest } from "../api/api";
import AuthContext from "../context/AuthContext";
import GroupCreate from "./Group/GroupCreate";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { token } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(true);
    apiRequest("/groups", { token })
      .then(setGroups)
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [token, showCreate]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-6 shadow-sm">
        <div className=" mx-auto px-6 flex justify-between items-center w-[90%]">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Your Groups</h1>
            <p className="text-slate-500 text-base m-0">Manage your HR groups and surveys</p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="bg-gradient-to-tr from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-lg text-base font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
            Create New Group
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {showCreate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-5">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
              <GroupCreate onClose={() => setShowCreate(false)} />
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
            <p className="text-base">Loading your groups...</p>
          </div>
        ) : (
          <>
            {groups.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[50vh] bg-white rounded-xl border border-slate-200 text-center px-6 py-16">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <svg width="40" height="40" fill="#64748b" viewBox="0 0 24 24">
                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v-3c0-1.1.9-2 2-2h2c.85 0 1.55.55 1.84 1.28L16.2 18H4zm12.5-11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S15 4.67 15 5.5s.67 1.5 1.5 1.5zM12.5 11H11v5.5h8.5V11H12.5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">No groups yet</h3>
                <p className="text-slate-500 text-base leading-relaxed mb-8 max-w-md">
                  Get started by creating your first group to manage HR surveys and team assessments.
                </p>
                <button
                  onClick={() => setShowCreate(true)}
                  className="bg-gradient-to-tr from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-lg text-base font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                  Create Your First Group
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((g) => (
                  <div
                    key={g.id}
                    className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2 leading-snug">{g.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-2 h-2 rounded-full ${g.Survey?.title ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>
                          <span className="text-sm text-slate-500">
                            Survey: {g.Survey?.title || 'No survey assigned'}
                          </span>
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center ml-4">
                        <svg width="24" height="24" fill="#64748b" viewBox="0 0 24 24">
                          <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v-3c0-1.1.9-2 2-2h2c.85 0 1.55.55 1.84 1.28L16.2 18H4zm12.5-11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S15 4.67 15 5.5s.67 1.5 1.5 1.5zM12.5 11H11v5.5h8.5V11H12.5z" />
                        </svg>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/group/${g.id}`)}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition"
                    >
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      Manage Group
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
