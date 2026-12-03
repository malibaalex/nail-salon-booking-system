import CreateAppointmentService from "./appointment-create"
import DecideAppointmentService from "./appointment-decide"
import FindAppointmentByIdService from "./appointment-find-by-id"
import ListAppointmentsService from "./appointment-list"
import LookupAppointmentService from "./appointment-lookup"

const Appointment = {
  Create: new CreateAppointmentService(),
  FindById: new FindAppointmentByIdService(),
  Lookup: new LookupAppointmentService(),
  List: new ListAppointmentsService(),
  Decide: new DecideAppointmentService(),
}

export default Appointment
