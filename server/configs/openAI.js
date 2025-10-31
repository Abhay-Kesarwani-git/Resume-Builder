/**
 * @fileoverview This file contains the OpenAI API configuration.
 * @module configs/openAI
 */

import OpenAI from "openai";

/**
 * The OpenAI API instance.
 * @type {OpenAI}
 */
const openai = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: process.env.OPEN_AI_BASE_URL
});

export default openai;