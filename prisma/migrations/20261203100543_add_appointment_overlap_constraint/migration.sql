ALTER TABLE "Appointment"
  ADD CONSTRAINT "Appointment_ends_after_starts" CHECK ("endsAt" > "startsAt");

ALTER TABLE "Appointment"
  ADD CONSTRAINT "Appointment_no_accepted_overlap"
  EXCLUDE USING gist (tstzrange("startsAt", "endsAt") WITH &&)
  WHERE ("status" = 'ACCEPTED');