import { model } from "mongoose";
import { orderSchema } from "../schemas/OrderSchema";

export const orderModel = new model("order", orderSchema);
