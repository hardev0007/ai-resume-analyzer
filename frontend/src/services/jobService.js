/**
 * Job Matching API Service
 * 
 * This file handles all API calls related to job matching and analysis.
 * 
 * Methods:
 * - matchResume(resumeId, jobDescription) - Match resume with job
 * - analyzeMatch(resumeId, jobId) - Get detailed match analysis
 * - getSkillGap(resumeId, jobDescription) - Analyze skill gaps
 */

import API from './api';

/**
 * Match a resume with a job description
 * 
 * @param {string} resumeId - The resume ID
 * @param {string} jobDescription - The job description text
 * @returns {Promise} Match results with match percentage and gap analysis
 */
export const matchResume = async (resumeId, jobDescription) => {
  try {
    const response = await API.post('/api/job/match', {
      resume_id: resumeId,
      job_description: jobDescription,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to match resume' };
  }
};

/**
 * Get detailed analysis of a match result
 * 
 * @param {string} matchId - The match result ID
 * @returns {Promise} Detailed match analysis
 */
export const getMatchAnalysis = async (matchId) => {
  try {
    const response = await API.get(`/api/job/match/${matchId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get match analysis' };
  }
};

/**
 * Analyze skill gaps between resume and job
 * 
 * @param {string} resumeId - The resume ID
 * @param {string} jobDescription - The job description text
 * @returns {Promise} Skill gap analysis
 */
export const getSkillGap = async (resumeId, jobDescription) => {
  try {
    const response = await API.post('/api/job/skill-gap', {
      resume_id: resumeId,
      job_description: jobDescription,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to analyze skill gap' };
  }
};
