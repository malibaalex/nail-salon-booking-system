import { z } from "zod";

const IdSchema = z.uuid();
const IdParamSchema = z.object({ id: z.uuid() });

export { IdSchema, IdParamSchema };
