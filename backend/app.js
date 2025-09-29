// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { dbConnection } from "./database/dbConnection.js";
// import { errOrMiddleware } from "./error/error.js";
// import reservationRoute from "./routes/reservationRoute.js";

// const app = express();

// dotenv.config({ path: "./config/config.env"});

// //code here to connect backend with frontend
// app.use(cors({
//     origin: [process.env.FRONTEND_URL], //give path in which we have frontend code to connect and we can connect multiple frontend path using ,
//     methods: ["POST"], //in this we pass which method use in project like get,post,put,delete (method frontend to backend)
//     credentials: true,
// }));

// app.use(express.json());  //all thing convert in json format or object
// app.use(express.urlencoded({ extended: true}));  // it is used to get which type of data is
// app.use('/api/v1/reservation', reservationRoute);  //we can give whatever path we want 
// dbConnection();

// app.use('/api/v1/reservation', reservationRoute);
// app.use(errOrMiddleware);

// export default app;

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js";
import { errOrMiddleware } from "./error/error.js";
import reservationRoute from "./routes/reservationRoute.js";

const app = express();

// Load environment variables
dotenv.config({ path: "./config/config.env" });

// Connect frontend and allow requests
app.use(cors({
    origin: [process.env.FRONTEND_URL], // set this in .env
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1/reservation', reservationRoute);

// DB connection
dbConnection();

// Error handler
app.use(errOrMiddleware);

export default app;
