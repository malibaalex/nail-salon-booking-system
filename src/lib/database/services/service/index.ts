import CreateServiceService from "./service-create"
import FindServiceByIdService from "./service-find-by-id"
import ListActiveOnlyServicesService from "./service-list-active-only"
import ListAllServicesService from "./service-list-all"
import UpdateServiceService from "./service-update"

const Service = {
  Create: new CreateServiceService(),
  Update: new UpdateServiceService(),
  FindById: new FindServiceByIdService(),
  ListActiveOnly: new ListActiveOnlyServicesService(),
  ListAll: new ListAllServicesService(),
}

export default Service
