class AppointmentRescheduleService
  include AppointmentConstants

  def initialize(appointment:, new_start_time:)
    @appointment = appointment
    @new_start_time = new_start_time
  end

  def call
    return failure(RESCHEDULE_ERRORS[:time_missing]) if new_start_time.blank?

    parsed_time = parse_time
    return failure(RESCHEDULE_ERRORS[:invalid_time]) unless parsed_time

    duration = appointment.duration_minutes || 30
    new_end_time = parsed_time + duration.minutes

    return failure(RESCHEDULE_ERRORS[:conflict]) if conflict?(parsed_time, new_end_time)

    appointment.update!(
      start_time: parsed_time,
      end_time: new_end_time
    )

    success
  end

  private

  attr_reader :appointment, :new_start_time

  def parse_time
    Time.zone.parse(new_start_time.to_s)
  rescue
    nil
  end

  def conflict?(start_time, end_time)
    Appointment
      .where(doctor_id: appointment.doctor_id)
      .where.not(id: appointment.id)
      .where("start_time < ? AND end_time > ?", end_time, start_time)
      .exists?
  end

  def success
    { success: true, appointment: appointment }
  end

  def failure(error)
    { success: false, error: error }
  end
end
