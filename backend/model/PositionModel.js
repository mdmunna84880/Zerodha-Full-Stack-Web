import { model } from "mongoose";
import { positionSchema } from "../schemas/PositionSchema.js";

export const PositionModel = model("position", positionSchema);
