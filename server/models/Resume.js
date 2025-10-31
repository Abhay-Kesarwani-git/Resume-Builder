/**
 * @fileoverview This file contains the Mongoose schema for the Resume model.
 * @module models/Resume
 */

import mongoose from "mongoose";

/**
 * Represents a user's resume.
 * @constructor
 * @param {object} schema - The Mongoose schema for the resume.
 */
const ResumeSchema = new mongoose.Schema({
    /**
     * The ID of the user who owns the resume.
     * @type {mongoose.Schema.Types.ObjectId}
     */
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    /**
     * The title of the resume.
     * @type {string}
     */
    title : {
        type: String,
        default : "My Resume"
    },
    /**
     * Whether the resume is public.
     * @type {boolean}
     */
    public : {
        type: Boolean,
        default : false
    },
    /**
     * The professional summary of the resume.
     * @type {string}
     */
    professional_summary : {
        type: String,
        default : ""
    },
    /**
     * The skills listed on the resume.
     * @type {string[]}
     */
    skills: [String],
    /**
     * The personal information of the user.
     * @type {object}
     */
    personal_info: {
        full_name: {type : String , default : "" },
        email: {type : String , default : "" },
        phone: {type : String , default : "" },
        location: {type : String , default : "" },
        linkedIn: {type : String , default : "" },
        website: {type : String , default : "" },
        profession: {type : String , default : "" },
        image: {type : String , default : "" },
    },
    /**
     * The education history of the user.
     * @type {object[]}
     */
    education: [
        {
            institution: {type : String  },
            degree: {type : String  },
            field: {type : String  },
            graduation_date: {type : String  },
            gpa: {type : String  } 
        }
    ],
    /**
     * The work experience of the user.
     * @type {object[]}
     */
    experience: [
        {
            company: {type : String  },
            position: {type : String  },
            start_date: {type : String  },
            end_date: {type : String  },
            description: {type : String },
            is_current: {type : Boolean , default : false },

        }
    ],
    /**
     * The projects of the user.
     * @type {object[]}
     */
    projects: [
        {
            name: {type : String  },
            type : {type : String  },
            description: {type : String  },
        }
    ],
}, { timestamps: true , minimize : false});

const Resume = mongoose.model('Resume', ResumeSchema);

export default Resume;