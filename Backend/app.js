// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";

// const app = express();
// dotenv.config({ path: "./config/config.env" });

// export default app;


import express from "express";
 import dotenv from "dotenv";
 import cors from "cors";
import { dbConnection } from "./database/dbConnection.js";
import { errorMiddleware } from "./middlewares/error.js";
import reservationRoutes from "./routes/reservationRoute.js";


const app = express();


app.get("/", (req, res) => {
  res.send("Server is working!");
});

app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["POST"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/reservation", reservationRoutes);

app.use(errorMiddleware);
dbConnection();
export default app;



