export default function AppointmentCard({ appointment, onReschedule }) {
  const formatDateTime = (isoString) => {
    const date = new Date(isoString)
    return date.toLocaleString(undefined, {
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div style={{
      border: "1px solid #e0e0e0",
      borderRadius: 12,
      padding: 20,
      background: "white",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ 
              background: "#e3f2fd", 
              color: "#1976d2",
              padding: "4px 10px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 500
            }}>
              {appointment.doctor?.name || "N/A"}
            </span>
            <span style={{ color: "#666", fontSize: 12 }}>
              {appointment.doctor?.specialty}
            </span>
          </div>
          <p style={{ margin: "0 0 8px 0", fontSize: 16, fontWeight: 600, color: "#333" }}>
            {appointment.patient_name}
          </p>
          <p style={{ margin: "0 0 4px 0", color: "#666", fontSize: 14 }}>
            <strong>Time:</strong> {formatDateTime(appointment.start_time)}
          </p>
          <p style={{ margin: 0, color: "#666", fontSize: 14 }}>
            <strong>Duration:</strong> {appointment.duration_minutes} minutes
          </p>
        </div>
        <button
          onClick={() => onReschedule(appointment)}
          style={{
            padding: "12px 24px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: 500,
            fontSize: 14
          }}
        >
          Reschedule
        </button>
      </div>
    </div>
  )
}
