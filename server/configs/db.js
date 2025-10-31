/**
 * @fileoverview This file contains the database connection logic.
 * @module configs/db
 */

import mongoose from "mongoose";
import 'dotenv/config';

/**
 * Connects to the MongoDB database.
 * @async
 * @function connectDB
 * @returns {Promise<void>} A promise that resolves when the connection is successful.
 * @throws {Error} If the MONGO_URI is not defined in the environment variables.
 */
const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("MongoDB connected successfully");
        });
        let mongoUri = process.env.MONGO_URI;
        const projectName = "resume-builder";

        if (!mongoUri) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }

        if(mongoUri.endsWith('/')){
            mongoUri = mongoUri.slice(0, -1);
        }

        await mongoose.connect(`${mongoUri}/${projectName}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;