/**
 * @fileoverview This file contains the AI routes, which handle AI-powered resume enhancements.
 * @module routes/aiRoutes
 */

import express from 'express'
import protect from '../middlewares/authMiddleware.js';
import { enchanceJobDesc, enchanceProfessinalSummary, uploadResume } from '../controllers/AIController.js';

const aiRouter = express.Router();

/**
 * @api {post} /api/ai/enchance-pro-sum Enhance Professional Summary
 * @apiName EnhanceProfessionalSummary
 * @apiGroup AI
 * @apiDescription Enhances a professional summary using an AI model.
 * @apiBody {string} userContent The professional summary to be enhanced.
 * @apiSuccess {object} enhanceSummary The enhanced professional summary.
 */
aiRouter.post('/enchance-pro-sum', protect , enchanceProfessinalSummary)
/**
 * @api {post} /api/ai/enchance-job-desc Enhance Job Description
 * @apiName EnhanceJobDescription
 * @apiGroup AI
 * @apiDescription Enhances a job description using an AI model.
 * @apiBody {string} userContent The job description to be enhanced.
 * @apiSuccess {object} enhanceDesc The enhanced job description.
 */
aiRouter.post('/enchance-job-desc', protect , enchanceJobDesc)
/**
 * @api {post} /api/ai/upload-resume Upload Resume
 * @apiName UploadResume
 * @apiGroup AI
 * @apiDescription Uploads a resume to the database by extracting data from the provided text.
 * @apiBody {string} resumeText The resume text to be parsed.
 * @apiBody {string} title The title of the resume.
 * @apiSuccess {string} resumeId The ID of the new resume.
 */
aiRouter.post('/upload-resume', protect , uploadResume)

export default aiRouter;