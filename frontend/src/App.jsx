import { useState, useEffect } from "react"
import AppointmentCard from "./components/AppointmentCard"
import RescheduleModal from "./components/RescheduleModal"

function App() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    fetchAppointments()
  }, [])

  async function fetchAppointments() {
    try {
      const response = await fetch("http://localhost:3000/appointments")
      if (!response.ok) throw new Error("Failed to fetch appointments")
      const data = await response.json()
      setAppointments(data.sort((a, b) => new Date(a.start_time) - new Date(b.start_time)))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleRescheduleClick(appointment) {
    setSelectedAppointment(appointment)
    setShowModal(true)
    setSuccessMessage("")
  }

  async function handleRescheduleSubmit(newTime) {
    try {
      const response = await fetch(
        `http://localhost:3000/appointments/${selectedAppointment.id}/reschedule`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            appointment: { start_time: newTime }
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to reschedule")
      }

      setShowModal(false)
      setSelectedAppointment(null)
      setSuccessMessage("Appointment rescheduled successfully!")
      fetchAppointments()
    } catch (err) {
      throw err
    }
  }

  if (loading) return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <div style={{ fontSize: 18 }}>Loading appointments...</div>
    </div>
  )
  
  if (error) return (
    <div style={{ padding: 40, textAlign: "center", color: "red" }}>
      Error: {error}
    </div>
  )

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "#f5f5f5",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      <header style={{ 
        background: "white", 
        padding: "20px 40px", 
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        marginBottom: 24
      }}>
        <h1 style={{ margin: 0, fontSize: 24, color: "#333" }}>
          Appointment Scheduler
        </h1>
        <p style={{ margin: "4px 0 0 0", color: "#666" }}>
          Manage your appointments
        </p>
      </header>

      <div style={{ padding: "0 40px 40px", maxWidth: 900, margin: "0 auto" }}>
        {successMessage && (
          <div style={{ 
            background: "#d4edda", 
            color: "#155724", 
            padding: 16, 
            borderRadius: 8, 
            marginBottom: 24,
            border: "1px solid #c3e6cb"
          }}>
            {successMessage}
          </div>
        )}

        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: 20 
        }}>
          <h2 style={{ margin: 0, fontSize: 18, color: "#333" }}>
            All Appointments ({appointments.length})
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {appointments.map(apt => (
            <AppointmentCard 
              key={apt.id} 
              appointment={apt} 
              onReschedule={handleRescheduleClick} 
            />
          ))}
        </div>

        {appointments.length === 0 && (
          <div style={{ 
            textAlign: "center", 
            padding: 40, 
            color: "#666",
            background: "white",
            borderRadius: 8
          }}>
            No appointments found
          </div>
        )}
      </div>

      {showModal && (
        <RescheduleModal
          appointment={selectedAppointment}
          onClose={() => setShowModal(false)}
          onSubmit={handleRescheduleSubmit}
        />
      )}
    </div>
  )
}

export default App
