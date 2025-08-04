import React, { useState, useEffect, useContext } from "react";
import { apiRequest } from "../../api/api";
import AuthContext from "../../context/AuthContext";

export default function GroupCreate({ onClose }) {
  const [name, setName] = useState("");
  const [surveys, setSurveys] = useState([]);
  const [surveyId, setSurveyId] = useState("");
  const { token } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [surveysLoading, setSurveysLoading] = useState(true);

  useEffect(() => {
    setSurveysLoading(true);
    apiRequest("/surveys", { token })
      .then(setSurveys)
      .catch(() => {})
      .finally(() => setSurveysLoading(false));
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      await apiRequest("/groups", { method: "POST", token, body: { name, surveyId } });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{
      padding: '32px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#1a202c',
            margin: '0 0 4px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#3b82f6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v-3c0-1.1.9-2 2-2h2c.85 0 1.55.55 1.84 1.28L16.2 18H4zm12.5-11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S15 4.67 15 5.5s.67 1.5 1.5 1.5zM12.5 11H11v5.5h8.5V11H12.5z"/>
              </svg>
            </div>
            Create New Group
          </h2>
          <p style={{
            color: '#64748b',
            margin: 0,
            fontSize: '14px'
          }}>
            Set up a new group with an associated survey
          </p>
        </div>
        
        <button
          onClick={onClose}
          style={{
            width: '32px',
            height: '32px',
            border: 'none',
            backgroundColor: '#f1f5f9',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#e2e8f0';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#f1f5f9';
          }}
        >
          <svg width="16" height="16" fill="#64748b" viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {/* Group Name Field */}
        <div style={{ marginBottom: '24px' }}>
          <label htmlFor="groupName" style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#374151',
            marginBottom: '8px'
          }}>
            Group Name *
          </label>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none'
            }}>
              <svg width="20" height="20" fill="#9ca3af" viewBox="0 0 24 24">
                <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v-3c0-1.1.9-2 2-2h2c.85 0 1.55.55 1.84 1.28L16.2 18H4zm12.5-11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S15 4.67 15 5.5s.67 1.5 1.5 1.5zM12.5 11H11v5.5h8.5V11H12.5z"/>
              </svg>
            </div>
            <input
              id="groupName"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter group name (e.g., Sales Team Q1)"
              required
              style={{
                width: '100%',
                paddingLeft: '44px',
                paddingRight: '16px',
                paddingTop: '12px',
                paddingBottom: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '16px',
                backgroundColor: '#f9fafb',
                transition: 'all 0.2s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.backgroundColor = 'white';
                e.target.style.borderColor = '#3b82f6';
                e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.backgroundColor = '#f9fafb';
                e.target.style.borderColor = '#d1d5db';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
        </div>

        {/* Survey Selection Field */}
        <div style={{ marginBottom: '32px' }}>
          <label htmlFor="surveySelect" style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#374151',
            marginBottom: '8px'
          }}>
            Associated Survey *
          </label>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              zIndex: 1
            }}>
              <svg width="20" height="20" fill="#9ca3af" viewBox="0 0 24 24">
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
              </svg>
            </div>
            
            {surveysLoading ? (
              <div style={{
                width: '100%',
                paddingLeft: '44px',
                paddingRight: '16px',
                paddingTop: '12px',
                paddingBottom: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '16px',
                backgroundColor: '#f9fafb',
                color: '#9ca3af',
                display: 'flex',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid #e2e8f0',
                  borderTop: '2px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: '8px'
                }}></div>
                Loading surveys...
              </div>
            ) : (
              <select
                id="surveySelect"
                value={surveyId}
                onChange={e => setSurveyId(e.target.value)}
                required
                style={{
                  width: '100%',
                  paddingLeft: '44px',
                  paddingRight: '32px',
                  paddingTop: '12px',
                  paddingBottom: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px',
                  backgroundColor: '#f9fafb',
                  transition: 'all 0.2s',
                  outline: 'none',
                  boxSizing: 'border-box',
                  appearance: 'none',
                  cursor: 'pointer'
                }}
                onFocus={(e) => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.borderColor = '#3b82f6';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.backgroundColor = '#f9fafb';
                  e.target.style.borderColor = '#d1d5db';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <option value="">Choose a survey to associate with this group</option>
                {surveys.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            )}
            
            {/* Custom dropdown arrow */}
            {!surveysLoading && (
              <div style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none'
              }}>
                <svg width="20" height="20" fill="#9ca3af" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z"/>
                </svg>
              </div>
            )}
          </div>
          
          {/* Survey count info */}
          {!surveysLoading && surveys.length > 0 && (
            <p style={{
              margin: '6px 0 0 0',
              fontSize: '12px',
              color: '#64748b'
            }}>
              {surveys.length} survey{surveys.length !== 1 ? 's' : ''} available
            </p>
          )}
          
          {/* No surveys message */}
          {!surveysLoading && surveys.length === 0 && (
            <p style={{
              margin: '6px 0 0 0',
              fontSize: '12px',
              color: '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
              </svg>
              No surveys available. Please create a survey first.
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            marginBottom: '24px',
            padding: '12px 16px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <svg width="20" height="20" fill="#dc2626" viewBox="0 0 24 24">
              <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>
            <span style={{
              color: '#dc2626',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              {error}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '12px',
          paddingTop: '24px',
          borderTop: '1px solid #e2e8f0'
        }}>
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            style={{
              flex: 1,
              padding: '12px 16px',
              border: '1px solid #d1d5db',
              backgroundColor: 'white',
              color: '#374151',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              opacity: isLoading ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.backgroundColor = '#f9fafb';
                e.target.style.borderColor = '#9ca3af';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.target.style.backgroundColor = 'white';
                e.target.style.borderColor = '#d1d5db';
              }
            }}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={isLoading || surveysLoading || !name.trim() || !surveyId}
            style={{
              flex: 2,
              padding: '12px 16px',
              border: 'none',
              background: (isLoading || surveysLoading || !name.trim() || !surveyId) 
                ? '#9ca3af' 
                : 'linear-gradient(135deg, #3b82f6, #6366f1)',
              color: 'white',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: (isLoading || surveysLoading || !name.trim() || !surveyId) 
                ? 'not-allowed' 
                : 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: (isLoading || surveysLoading || !name.trim() || !surveyId)
                ? 'none'
                : '0 4px 12px rgba(59, 130, 246, 0.3)'
            }}
            onMouseEnter={(e) => {
              if (!isLoading && !surveysLoading && name.trim() && surveyId) {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading && !surveysLoading && name.trim() && surveyId) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
              }
            }}
          >
            {isLoading ? (
              <>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid white',
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                Creating Group...
              </>
            ) : (
              <>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                Create Group
              </>
            )}
          </button>
        </div>
      </form>

      {/* CSS Animation for spinner */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}