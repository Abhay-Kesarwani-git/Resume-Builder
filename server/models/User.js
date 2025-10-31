/**
 * @fileoverview This file contains the Mongoose schema for the User model.
 * @module models/User
 */

import mongoose from "mongoose";
import bcrypt from "bcrypt";

/**
 * Represents a user of the application.
 * @constructor
 * @param {object} schema - The Mongoose schema for the user.
 */
const UserSchema = new mongoose.Schema({
    /**
     * The user's name.
     * @type {string}
     */
    name: {
        type: String,
        required: true,
    },
    /**
     * The user's email address.
     * @type {string}
     */
    email: {
        type: String,
        required: true,
        unique: true,
    },
    /**
     * The user's password.
     * @type {string}
     */
    password: {
        type: String,
        required: true,
    },
}, { timestamps: true });

/**
 * Compares a candidate password with the user's hashed password.
 * @param {string} candidatePassword - The password to compare.
 * @returns {Promise<boolean>} A promise that resolves to true if the passwords match, and false otherwise.
 */
UserSchema.methods.comparePassword = function (candidatePassword) {
    return  bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', UserSchema);

export default User;