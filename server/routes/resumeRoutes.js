/**
 * @fileoverview This file contains the resume routes, which handle creating, deleting, and updating resume data.
 * @module routes/resumeRoutes
 */

import express from "express"
import protect from "../middlewares/authMiddleware.js";
import { createResume, deleteResume, getResumeByPublicId, getResumeByUserId, updateResume } from "../controllers/resumeController.js";

const resumeRouter = express.Router();

/**
 * @api {post} /api/resumes/create Create Resume
 * @apiName CreateResume
 * @apiGroup Resume
 * @apiDescription Creates a new resume for the authenticated user.
 * @apiBody {string} title The title of the new resume.
 * @apiSuccess {object} resume The new resume data.
 */
resumeRouter.post('/create', protect, createResume);
/**
 * @api {put} /api/resumes/update Update Resume
 * @apiName UpdateResume
 * @apiGroup Resume
 * @apiDescription Updates a resume's data.
 * @apiBody {string} resumeId The ID of the resume to update.
 * @apiBody {object} resumeData The new data for the resume.
 * @apiSuccess {object} resume The updated resume data.
 */
resumeRouter.put('/update', protect, updateResume);
/**
 * @api {delete} /api/resumes/delete/:id Delete Resume
 * @apiName DeleteResume
 * @apiGroup Resume
 * @apiDescription Deletes a resume by its ID.
 * @apiParam {string} id The ID of the resume to delete.
 * @apiSuccess {string} message A success message.
 */
resumeRouter.delete('/delete/:id', protect, deleteResume);
/**
 * @api {get} /api/resumes/get/:resumeId Get Resume
 * @apiName GetResume
 * @apiGroup Resume
 * @apiDescription Retrieves a resume by its ID for the authenticated user.
 * @apiParam {string} resumeId The ID of the resume to retrieve.
 * @apiSuccess {object} resume The resume data.
 */
resumeRouter.get('/get/:resumeId', protect, getResumeByUserId);
/**
 * @api {get} /api/resumes/public/:resumeId Get Public Resume
 * @apiName GetPublicResume
 * @apiGroup Resume
 * @apiDescription Retrieves a public resume by its ID.
 * @apiParam {string} resumeId The ID of the resume to retrieve.
 * @apiSuccess {object} resume The resume data.
 */
resumeRouter.get('/public/:resumeId', getResumeByPublicId);

export default resumeRouter;