/**
 * @fileoverview This file contains the user controller, which handles user registration, login, and data retrieval.
 * @module controllers/UserController
 */

import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Resume from "../models/Resume.js";

/**
 * Generates a JWT token for a given user ID.
 * @function generateToken
 * @param {string} userId - The user ID to generate a token for.
 * @returns {string} The generated JWT token.
 */
const generateToken = (userId) => {
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
    return token;
}

/**
 * Registers a new user.
 * @async
 * @function registerUser
 * @param {object} req - The Express request object.
 * @param {object} req.body - The request body.
 * @param {string} req.body.name - The user's name.
 * @param {string} req.body.email - The user's email.
 * @param {string} req.body.password - The user's password.
 * @param {object} res - The Express response object.
 * @returns {Promise<object>} A JSON response containing a success message, token, and user data, or an error message.
 */
export const registerUser = async (req, res) => {
  try{
    const { name, email, password } = req.body;
    if(!name || !email || !password){
      return res.status(400).json({ message : "All fields are required"});
    }
    
    //check if user already exists
    const existingUser = await User.findOne({ email });
    if(existingUser){
      return res.status(400).json({ message : "User already exists"});
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password : hashedPassword
    });

    await newUser.save();

    const token = generateToken(newUser._id);
    newUser.password = undefined; //hide password


    res.status(201).json({ message : "User registered successfully" , token, existingUser : newUser });
  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ message: "Server Error" });
  }


}

/**
 * Logs in a user.
 * @async
 * @function loginUser
 * @param {object} req - The Express request object.
 * @param {object} req.body - The request body.
 * @param {string} req.body.email - The user's email.
 * @param {string} req.body.password - The user's password.
 * @param {object} res - The Express response object.
 * @returns {Promise<object>} A JSON response containing a success message, token, and user data, or an error message.
 */
export const loginUser = async (req, res) => {
  try{
    const { email, password } = req.body;
    if(!email || !password){
      return res.status(400).json({ message : "All fields are required"});
    }
    
    const user = await User.findOne({ email });
    if(!user){
        return res.status(400).json({ message : "Invalid email or password"});
        }
    const isMatch = await user.comparePassword(password);
    if(!isMatch){
        return res.status(400).json({ message : "Invalid email or password"});
    }

    const token = generateToken(user._id);
    user.password = undefined; //hide password

    res.status(200).json({ message : "User logged in successfully" , token, user });
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({ message: "Server Error" });
  }
}

/**
 * Retrieves a user's data.
 * @async
 * @function getUserData
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 * @returns {Promise<object>} A JSON response containing the user's data or an error message.
 */
export const getUserData = async (req, res) => {
    try{    
        const userId = req.userId;
        const user = await User.findById(userId).select('-password');
        if(!user){
            return res.status(404).json({ message : "User not found"});
        }
        res.status(200).json({ user });
    }
    catch (error) {
        console.error("Error in getUserData:", error);
        res.status(500).json({ message: "Server Error" });
    }
}

/**
 * Retrieves a user's resume data.
 * @async
 * @function getUserResume
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 * @returns {Promise<object>} A JSON response containing the user's resume data or an error message.
 */
export const getUserResume = async (req, res) => {
    try{    
        const userId = req.userId;
        const resumes = await Resume.find({ userId });
        
        if(resumes.length === 0){
            return res.status(404).json({ message : "No resume data found for user"});
        }
        return res.status(200).json({ resumes });
    }
    catch (error) {
        console.error("Error in getUserResume:", error);
        res.status(500).json({ message: "Server Error" });
    }
}