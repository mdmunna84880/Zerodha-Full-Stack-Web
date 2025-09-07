import { model } from "mongoose";
import { holdingSchema } from "../schemas/HoldingSchema.js";

export const HoldingModel = model("holding", holdingSchema);
