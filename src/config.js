import dotenv from "dotenv";


export const configDB = {
    mongoUri: process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/vite_project",
}

