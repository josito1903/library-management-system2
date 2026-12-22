// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";

// import { db } from "./config/db.js";

// import authRouter from "./API/routes/auth.routes.js";
// import userRouter from "./API/routes/user.routes.js";
// import bookRouter from "./API/routes/book.routes.js";
// import borrowRouter from "./API/routes/borrow.routes.js";
// import notificationRouter from "./API/routes/notification.routes.js";
// import reportRouter from "./API/routes/report.routes.js";

// dotenv.config();

// const app = express();

// // Connect MongoDB
// // db();

// // Middleware
// // app.use(
// //     cors({
// //         origin: "http://localhost:5174", // Change to 5173 if your frontend runs on 5173
// //         credentials: true,
// //         methods: ["GET", "POST", "PUT", "DELETE"],
// //         allowedHeaders: ["Content-Type", "Authorization"],
// //     })
// // );
// app.use(
//     cors({
//         origin: [
//             "http://localhost:5173",
//             "http://localhost:5174",
//             "https://library-management-system2-1.onrender.com"
//         ],
//         credentials: true,
//     })
// );
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// // Static Folder
// app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// // Routes
// app.use("/api/auth", authRouter);
// app.use("/api/user", userRouter);
// app.use("/api/books", bookRouter);
// app.use("/api/borrows", borrowRouter);
// app.use("/api/notifications", notificationRouter);
// app.use("/api/reports", reportRouter);

// // Test Route
// app.get("/", (req, res) => {
//     res.json({
//         success: true,
//         message: "Library Management System API is running.",
//     });
// });

// // Error Handler
// app.use((err, req, res, next) => {
//     console.error(err.stack);

//     res.status(500).json({
//         success: false,
//         message: err.message || "Internal Server Error",
//     });
// });

// export default app;


import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import authRouter from "./API/routes/auth.routes.js";
import userRouter from "./API/routes/user.routes.js";
import bookRouter from "./API/routes/book.routes.js";
import borrowRouter from "./API/routes/borrow.routes.js";
import notificationRouter from "./API/routes/notification.routes.js";
import reportRouter from "./API/routes/report.routes.js";

dotenv.config();

const app = express();

// CORS Configuration
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://library-management-system2-1.onrender.com"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Static Files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/books", bookRouter);
app.use("/api/borrows", borrowRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/reports", reportRouter);

// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Library Management System API is running."
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

export default app;