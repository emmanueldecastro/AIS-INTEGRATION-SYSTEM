import cors from "cors";
import "dotenv/config.js";
import express from "express";
import studentRoutes from "./routers/studentRoutes.js";

const app = express();

let corsOptions = {
  origin: process.env.ORIGIN,
};

app.use(express.json());
app.use(cors(corsOptions));

try {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Listening to port ${process.env.PORT || 5000}...`);
  });
} catch (e) {
  console.log(e);
}

app.use("/student", studentRoutes);
