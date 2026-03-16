# Appointment Scheduler

A Rails + React application for managing medical appointments with rescheduling functionality and conflict detection.

## Features

- View all appointments in a clean, organized UI
- Reschedule appointments with a datetime picker
- Conflict detection - prevents double-booking
- Multiple doctors support with specialties

## Tech Stack

- **Backend**: Ruby on Rails 8.1
- **Frontend**: React 18 with Vite
- **Database**: PostgreSQL
- **API**: RESTful JSON API

## Getting Started

### Prerequisites

- Ruby 3.4+
- Node.js 18+
- PostgreSQL

### Backend Setup

```bash
cd appointments_backend

# Install dependencies
bundle install

# Create and migrate database
rails db:create db:migrate

# Seed with sample data
rails db:seed

# Start server
rails server
```

The backend runs on http://localhost:3000

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend runs on http://localhost:5173

## API Endpoints

### GET /appointments

Returns all appointments with doctor information.

```bash
curl http://localhost:3000/appointments
```

### PATCH /appointments/:id/reschedule

Reschedule an appointment.

**Request:**
```bash
curl -X PATCH http://localhost:3000/appointments/1/reschedule \
  -H "Content-Type: application/json" \
  -d '{"appointment":{"start_time":"2026-03-20T15:00:00Z"}}'
```

**Success Response (200):**
```json
{
  "id": 1,
  "patient_name": "John Smith",
  "start_time": "2026-03-20T15:00:00.000Z",
  "end_time": "2026-03-20T15:30:00.000Z",
  "duration_minutes": 30,
  "doctor": { "id": 1, "name": "Dr. Sarah Johnson" }
}
```

**Conflict Response (409):**
```json
{
  "error": "Selected time slot is unavailable"
}
```

## Testing

### Backend Tests
```bash
cd appointments_backend
bundle exec rails test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Seeded Data

The database comes with:
- 3 doctors (General Practice, Cardiology, Pediatrics)
- 4 patients
- 5 sample appointments
