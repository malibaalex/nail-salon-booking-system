import { z } from "zod"

const IdSchema = z.string().min(1)
const IdParamSchema = z.object({ id: IdSchema })

export { IdSchema, IdParamSchema }
