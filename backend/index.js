import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

import { HoldingModel } from "./model/HoldingModel.js";
import { PositionModel } from "./model/PositionModel.js";

const PORT = process.env.PORT || 3002;
const URI = process.env.MONGO_URL;

// ? Connect to Database
main()
  .then(() => {
    console.log("Data base is connected");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(URI);
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to the Stock Trading App");
});

app.get("/allHoldings", async (req, res) => {
  const allHoldings = await HoldingModel.find();
  res.json(allHoldings);
});
app.get("/allPositions", async (req, res) => {
  const allPositions = await PositionModel.find();
  res.json(allPositions);
});
// app.get("/addPosition", async (req, res) => {
//   let tempData = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   try {
//     const result = await PositionModel.insertMany(tempData);
//     res.send("Done!");
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("Error in inserting documents");
//   }
// });

app.listen(PORT, async () => {
  console.log(`App is started on port ${PORT}`);
})
