/**
 * @fileoverview This file contains the user routes, which handle user registration, login, and data retrieval.
 * @module routes/userRoutes
 */

import express from 'express';
import { getUserData, getUserResume, loginUser, registerUser } from '../controllers/UserController.js';
import protect from '../middlewares/authMiddleware.js';


const userRouter = express.Router();

/**
 * @api {post} /api/users/register Register User
 * @apiName RegisterUser
 * @apiGroup User
 * @apiDescription Registers a new user.
 * @apiBody {string} name The user's name.
 * @apiBody {string} email The user's email.
 * @apiBody {string} password The user's password.
 * @apiSuccess {string} message A success message.
 * @apiSuccess {string} token The JWT token.
 * @apiSuccess {object} existingUser The new user's data.
 */
userRouter.post('/register', registerUser);
/**
 * @api {post} /api/users/login Login User
 * @apiName LoginUser
 * @apiGroup User
 * @apiDescription Logs in a user.
 * @apiBody {string} email The user's email.
 * @apiBody {string} password The user's password.
 * @apiSuccess {string} message A success message.
 * @apiSuccess {string} token The JWT token.
 * @apiSuccess {object} user The user's data.
 */
userRouter.post('/login', loginUser);
/**
 * @api {get} /api/users/data Get User Data
 * @apiName GetUserData
 * @apiGroup User
 * @apiDescription Retrieves a user's data.
 * @apiSuccess {object} user The user's data.
 */
userRouter.get('/data',protect, getUserData);
/**
 * @api {get} /api/users/resumes Get User Resumes
 * @apiName GetUserResumes
 * @apiGroup User
 * @apiDescription Retrieves a user's resume data.
 * @apiSuccess {object[]} resumes The user's resume data.
 */
userRouter.get('/resumes', protect, getUserResume);

export default userRouter; 