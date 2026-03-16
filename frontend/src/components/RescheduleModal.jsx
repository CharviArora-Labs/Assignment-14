import { useState } from "react"

export default function RescheduleModal({ appointment, onClose, onSubmit }) {
  const [time, setTime] = useState(() => {
    const date = new Date(appointment.start_time)
    return new Date(date.getTime() + date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
  })
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError("")

    try {
      await onSubmit(time)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "white",
        padding: 24,
        borderRadius: 8,
        maxWidth: 420,
        width: "90%"
      }}>
        <h2 style={{ marginTop: 0, color: "#333" }}>Reschedule Appointment</h2>
        
        <div style={{ background: "#f8f9fa", padding: 12, borderRadius: 6, marginBottom: 16 }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>Patient:</strong> {appointment.patient_name}</p>
          <p style={{ margin: "0 0 8px 0" }}><strong>Doctor:</strong> {appointment.doctor?.name || "N/A"}</p>
          <p style={{ margin: 0 }}><strong>Current:</strong> {new Date(appointment.start_time).toLocaleString()} ({appointment.duration_minutes} min)</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 8, fontWeight: 500 }}>
              New Time:
            </label>
            <input
              type="datetime-local"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              style={{ 
                width: "100%", 
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: 4,
                fontSize: 14
              }}
            />
          </div>

          {error && (
            <div style={{
              background: "#fff3cd",
              color: "#856404",
              padding: 12,
              borderRadius: 4,
              marginBottom: 16,
              border: "1px solid #ffeaa7"
            }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "10px 20px",
                background: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: "10px 20px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: submitting ? "not-allowed" : "pointer",
                opacity: submitting ? 0.7 : 1
              }}
            >
              {submitting ? "Rescheduling..." : "Confirm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
