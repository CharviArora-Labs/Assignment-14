Appointment.destroy_all
Patient.destroy_all
Doctor.destroy_all

doctors = [
  { name: "Dr. Sarah Johnson", specialty: "General Practice" },
  { name: "Dr. Michael Chen", specialty: "Cardiology" },
  { name: "Dr. Emily Brown", specialty: "Pediatrics" }
]

doctors.each do |doc|
  Doctor.create!(name: doc[:name], specialty: doc[:specialty])
end

patients = [
  { name: "John Smith", email: "john@example.com" },
  { name: "Jane Doe", email: "jane@example.com" },
  { name: "Bob Wilson", email: "bob@example.com" },
  { name: "Alice Brown", email: "alice@example.com" }
]

patients.each do |pat|
  Patient.create!(name: pat[:name], email: pat[:email])
end

doc1 = Doctor.find_by(name: "Dr. Sarah Johnson")
doc2 = Doctor.find_by(name: "Dr. Michael Chen")
pat1 = Patient.find_by(name: "John Smith")
pat2 = Patient.find_by(name: "Jane Doe")
pat3 = Patient.find_by(name: "Bob Wilson")
pat4 = Patient.find_by(name: "Alice Brown")

Appointment.create!(doctor: doc1, patient: pat1, start_time: Time.zone.parse("2026-03-20 09:00"), end_time: Time.zone.parse("2026-03-20 09:30"), duration_minutes: 30)
Appointment.create!(doctor: doc1, patient: pat2, start_time: Time.zone.parse("2026-03-20 10:00"), end_time: Time.zone.parse("2026-03-20 10:30"), duration_minutes: 30)
Appointment.create!(doctor: doc1, patient: pat3, start_time: Time.zone.parse("2026-03-20 14:00"), end_time: Time.zone.parse("2026-03-20 14:30"), duration_minutes: 30)

Appointment.create!(doctor: doc2, patient: pat4, start_time: Time.zone.parse("2026-03-20 09:30"), end_time: Time.zone.parse("2026-03-20 10:00"), duration_minutes: 30)
Appointment.create!(doctor: doc2, patient: pat1, start_time: Time.zone.parse("2026-03-20 11:00"), end_time: Time.zone.parse("2026-03-20 11:30"), duration_minutes: 30)

puts "Seeded #{Doctor.count} doctors, #{Patient.count} patients, #{Appointment.count} appointments"
