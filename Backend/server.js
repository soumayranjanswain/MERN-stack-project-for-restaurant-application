
 
// import app from "./app.js";

// const PORT = process.env.PORT || 4000;

// app.listen(PORT, () => {
//   console.log(`SERVER HAS STARTED AT PORT ${PORT}`);
// });

// server.js




import dotenv from "dotenv";
import app from "./app.js";
 import cors from "cors";



dotenv.config({ path: "./Backend/config/.env" });

app.use(cors());

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(` SERVER HAS STARTED AT PORT ${PORT}`);
});





