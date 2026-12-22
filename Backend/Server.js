// 

// import "dotenv/config";
// import dotenv from "dotenv";
// import app from "./app.js";
// import { db } from "./config/db.js";

// dotenv.config();

// const PORT = process.env.PORT || 5000;

// const startServer = async() => {
//     try {
//         await db(); // Wait for MongoDB connection

//         app.listen(PORT, () => {
//             console.log(`Server running on port ${PORT}`);
//         });

//     } catch (error) {
//         console.log(error);
//     }
// };

// startServer();



import "dotenv/config";
import app from "./app.js";
import { db } from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async() => {
    try {
        await db();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();