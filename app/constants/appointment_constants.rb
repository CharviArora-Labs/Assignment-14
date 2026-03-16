module AppointmentConstants
  RESCHEDULE_ERRORS = {
    time_missing: "Start time parameter is required",
    invalid_time: "Invalid time format",
    conflict: "Selected time slot is unavailable"
  }.freeze
end