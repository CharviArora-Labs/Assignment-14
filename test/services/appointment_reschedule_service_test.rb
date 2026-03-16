require "test_helper"

class AppointmentRescheduleServiceTest < ActiveSupport::TestCase
  setup do
    @doctor = Doctor.create!(name: "Dr Smith")

    @patient = Patient.create!(
      name: "Test",
      email: "test@test.com"
    )

    @appointment = Appointment.create!(
      doctor: @doctor,
      patient: @patient,
      start_time: Time.zone.parse("2026-01-01 10:00"),
      end_time: Time.zone.parse("2026-01-01 10:30"),
      duration_minutes: 30
    )
  end

  test "reschedules successfully" do
    service = AppointmentRescheduleService.new(
      appointment: @appointment,
      new_start_time: "2026-01-01 11:00"
    )

    result = service.call

    assert result[:success]
  end
end