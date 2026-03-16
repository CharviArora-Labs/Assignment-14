class AppointmentsController < ApplicationController
  include AppointmentConstants

  def index
    @appointments = Appointment.includes(:doctor).all
    render json: @appointments, include: :doctor
  end

  def show
    @appointment = Appointment.includes(:doctor).find(params[:id])
    render json: @appointment, include: :doctor
  end

  def reschedule
    appointment = Appointment.find(params[:id])

    result = AppointmentRescheduleService.new(
      appointment: appointment,
      new_start_time: reschedule_params[:start_time]
    ).call

    if result[:success]
      render json: result[:appointment], include: :doctor, status: :ok
    else
      render json: { error: result[:error] }, status: error_status(result[:error])
    end
  end

  private

  def reschedule_params
    params.require(:appointment).permit(:start_time)
  end

  def error_status(error)
    if error == RESCHEDULE_ERRORS[:conflict]
      :conflict
    else
      :unprocessable_entity
    end
  end
end
