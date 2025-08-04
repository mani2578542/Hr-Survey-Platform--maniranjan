import React, { useEffect, useState } from "react";
import { apiRequest } from "../../api/api";
import { useParams } from "react-router-dom";

export default function EmployeeSurvey() {
  const { token } = useParams();
  const [survey, setSurvey] = useState(null);
  const [responses, setResponses] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [aiInsight, setAiInsight] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    apiRequest(`/survey-submission/${token}`)
      .then((res) => {
        setSurvey(res.survey);
      })
      .catch((err) => {
        setError("Invalid or expired survey link.");
      });
  }, [token]);

 const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setError("");

  try {
    // Ensure responses are formatted with proper keys
    const formattedResponses = Object.keys(responses).map((key) => ({
      questionId: parseInt(key),
      answer: responses[key],
    }));

    const res = await apiRequest(`/survey-submission/${token}`, {
      method: "POST",
      body: { responses: formattedResponses },
    });

    setAiInsight(res.aiInsights || "No insight available.");
    setSubmitted(true);
  } catch (err) {
    console.error("Submission Error:", err);
    setError(err.message || "Submission failed. Try again.");
  } finally {
    setIsSubmitting(false);
  }
};


  if (error) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "#dc2626" }}>
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!survey) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>Loading survey...</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ backgroundColor: "#ecfdf5", borderRadius: "12px", padding: "32px", textAlign: "center", border: "1px solid #d1fae5" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#065f46" }}>✅ Survey Submitted</h2>
          <p style={{ fontSize: "16px", color: "#065f46", marginTop: "12px" }}>
            Thank you for your feedback!
          </p>
          {/* {aiInsight && (
            <div style={{ marginTop: "24px", padding: "16px", backgroundColor: "#f0fdf4", borderRadius: "8px", border: "1px solid #bbf7d0", textAlign: "left" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "18px", color: "#065f46" }}>AI Insight:</h3>
              <p style={{ margin: 0, color: "#047857" }}>{aiInsight}</p>
            </div>
          )} */}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "16px" }}>{survey.title}</h1>
      <p style={{ marginBottom: "24px", color: "#4b5563" }}>{survey.description}</p>

      <form onSubmit={handleSubmit}>
        {survey.SurveyQuestions.map((q, i) => (
          <div key={q.id} style={{ marginBottom: "24px" }}>
            <label htmlFor={`q-${q.id}`} style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#111827" }}>
              {i + 1}. {q.questionText}
            </label>

            {q.type === "scale" ? (
              <select
                id={`q-${q.id}`}
                required
                value={responses[q.id] || ""}
                onChange={(e) => setResponses((prev) => ({ ...prev, [q.id]: e.target.value }))}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  backgroundColor: "#fff",
                }}
              >
                <option value="">Select a rating</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            ) : (
              <textarea
                id={`q-${q.id}`}
                required
                rows="3"
                value={responses[q.id] || ""}
                onChange={(e) => setResponses((prev) => ({ ...prev, [q.id]: e.target.value }))}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
                placeholder="Type your answer here..."
              />
            )}
          </div>
        ))}

        {error && (
          <div style={{ color: "#dc2626", marginBottom: "16px" }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: isSubmitting ? "#9ca3af" : "#3b82f6",
            color: "white",
            padding: "12px 32px",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: isSubmitting ? "not-allowed" : "pointer",
          }}
        >
          {isSubmitting ? "Submitting..." : "Submit Survey"}
        </button>
      </form>
    </div>
  );
}
