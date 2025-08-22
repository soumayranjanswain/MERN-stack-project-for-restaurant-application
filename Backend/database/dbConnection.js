// import mongoose from "mongoose";

// export const dbConnection = () => {
//   mongoose
//     .connect(process.env.MONGO_URI, {
//       dbName: "RESTAURANT",
//     })
//     .then(() => {
//       console.log("Connected to database!");
//     })
//     .catch((err) => {
//       console.log(`Some error occured while connecing to database: ${err}`);
//     });
// };

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./config/.env" });  // correct relative path

export const dbConnection = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(` MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(" MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};


// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config({ path: "../config/.env" }); // correct path
// console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

// export const dbConnection = () => {
//   mongoose
//     .connect(process.env.MONGO_URI, {
//       dbName: "RESTAURANT",
//     })
//     .then(() => {
//       console.log(" Connected to database!");
//     })
//     .catch((err) => {
//       console.log(` Some error occurred while connecting to database: ${err}`);
//     });
// };

// import mongoose from "mongoose";

// export const dbConnection = () => {
//   mongoose
//     .connect(process.env.MONGO_URI, {
//       dbName: "RESERVATIONS",
//     })
//     .then(() => {
//       console.log("Connected to database!");
//     })
//     .catch((err) => {
//       console.log(`Some error occured while connecing to database: ${err}`);
//     });
// };