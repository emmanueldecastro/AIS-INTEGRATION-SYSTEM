import express from "express";
import "dotenv/config.js";

import authRoutes from './routes/authRoutes.js';


// init app
const app = express();


// Middleware
app.use(express.json());


// This is used to log the request on the console
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

try {
  app.listen(process.env.PORT || 4000, () => {
    console.log(`listening  to port ${process.env.PORT || 4000}...`);
  });
} catch (e) {
  console.log(e);
}


app.use("/auth", authRoutes);