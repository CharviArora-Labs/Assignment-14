# Assignment 14: End-to-End Feature Delivery (Rails and React)

## Feature: Appointment Reschedule with Conflict Protection

This assignment implements a complete end-to-end feature for rescheduling medical appointments with conflict detection.

---

## What Was Built

### 1. Backend API (Rails)

**Endpoint:**
```
PATCH /appointments/:id/reschedule
```

**Request Body:**
```json
{
  "appointment": {
    "start_time": "2026-03-20T15:00:00Z"
  }
}
```

**Response Codes:**
- `200 OK` - Successful reschedule
- `409 Conflict` - Time slot unavailable
- `422 Unprocessable Entity` - Invalid parameters

**Key Components:**
- `app/controllers/appointments_controller.rb` - REST endpoints
- `app/service/appointment_reschedule_service.rb` - Business logic
- `app/constants/appointment_constants.rb` - Error messages

### 2. Conflict Detection Logic

The backend checks for overlapping appointments:
```ruby
Appointment
  .where(doctor_id: appointment.doctor_id)
  .where.not(id: appointment.id)
  .where("start_time < ? AND end_time > ?", end_time, start_time)
  .exists?
```

This prevents double-booking the same doctor.

### 3. Frontend (React)

**Features:**
- Appointment list with doctor name and specialty
- Reschedule button for each appointment
- Modal with datetime picker
- Error handling for conflicts
- Success feedback

**Components:**
- `App.jsx` - Main page with appointment list
- `AppointmentCard.jsx` - Individual appointment display
- `RescheduleModal.jsx` - Reschedule form

### 4. Tests

**Backend Tests:**
- Service tests for reschedule logic
- Conflict detection verification

**Frontend Tests:**
- API integration tests
- Error handling tests

---

## Demo Steps

### Prerequisites
- Ruby 3.4+ installed
- Node.js 18+ installed
- PostgreSQL installed and running

### Setup

1. **Start Backend:**
   ```bash
   cd appointments_backend
   bundle install
   rails db:create db:migrate db:seed
   rails server
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Manual Testing

1. **View Appointments**
   - Open http://localhost:5173
   - See list of appointments sorted by time

2. **Successful Reschedule**
   - Click "Reschedule" on any appointment
   - Select a new time that doesn't conflict
   - Click "Confirm"
   - See success message and updated time

3. **Conflict Scenario**
   - Note an appointment at 9:00-9:30
   - Try to reschedule to 9:15
   - See error: "Selected time slot is unavailable"

4. **Test via API**
   ```bash
   # Successful reschedule
   curl -X PATCH http://localhost:3000/appointments/1/reschedule \
     -H "Content-Type: application/json" \
     -d '{"appointment":{"start_time":"2026-03-20T15:00:00Z"}}'

   # Conflict
   curl -X PATCH http://localhost:3000/appointments/1/reschedule \
     -H "Content-Type: application/json" \
     -d '{"appointment":{"start_time":"2026-03-20T09:15:00Z"}}'
   ```

---

## Architecture Summary

| Layer | Technology | Responsibility |
|-------|------------|----------------|
| Backend | Rails 8.1 | REST API, business logic |
| Database | PostgreSQL | Data persistence |
| Frontend | React 18 + Vite | UI components |
| Testing | Minitest + Vitest | Test coverage |

---

## Self-Check Questions

### 1. How do backend and frontend contracts align?

- **Frontend sends:** `appointment: { start_time: "ISO8601 string" }`
- **Backend expects:** Same format via strong params
- **Backend returns:** JSON with appointment data including doctor info
- Both use JSON for communication

### 2. What happens on schedule conflict?

1. User selects a time in the frontend
2. Frontend sends PATCH request to `/appointments/:id/reschedule`
3. Backend service checks for overlapping appointments
4. If overlap exists → returns 409 Conflict with error message
5. Frontend displays error to user
6. If no overlap → updates appointment and returns success

### 3. Which tests guard the new behavior?

- **Service tests:** Verify conflict detection logic works
- **API tests:** Verify correct HTTP status codes returned
- **Frontend tests:** Verify API calls and error handling

---

## Files Changed

### Backend
- `app/controllers/appointments_controller.rb` - Added reschedule action
- `app/service/appointment_reschedule_service.rb` - Business logic
- `app/constants/appointment_constants.rb` - Error messages
- `db/seeds.rb` - Sample data with multiple doctors

### Frontend
- `src/App.jsx` - Main page with appointment list
- `src/components/AppointmentCard.jsx` - Appointment display
- `src/components/RescheduleModal.jsx` - Reschedule form

### Tests
- `test/services/appointment_reschedule_service_test.rb` - Backend tests

---

## Completion Criteria Met

- [x] Feature works end-to-end in local environment
- [x] Conflict scenario handled gracefully
- [x] Evidence includes tests and manual run
- [x] Review possible without extra clarifications
