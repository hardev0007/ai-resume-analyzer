/**
 * Resume API Service
 * 
 * This file handles all API calls related to resume operations.
 * 
 * Methods:
 * - uploadResume(file) - Upload a resume file
 * - getResumeAnalysis(resumeId) - Get analysis results
 * - deleteResume(resumeId) - Delete a resume
 * - listResumes() - Get all user's resumes
 */

import API from './api';

/**
 * Upload a resume file to the backend
 * 
 * @param {File} file - The resume file (PDF or DOCX)
 * @returns {Promise} Response with resumeId and extracted data
 */
export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await API.post('/api/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to upload resume' };
  }
};

/**
 * Get detailed analysis of a resume
 * 
 * @param {string} resumeId - The resume ID
 * @returns {Promise} Detailed analysis including extracted data
 */
export const getResumeAnalysis = async (resumeId) => {
  try {
    const response = await API.get(`/api/resume/${resumeId}/analysis`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to get analysis' };
  }
};

/**
 * Delete a resume
 * 
 * @param {string} resumeId - The resume ID
 * @returns {Promise} Deletion confirmation
 */
export const deleteResume = async (resumeId) => {
  try {
    const response = await API.delete(`/api/resume/${resumeId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete resume' };
  }
};

/**
 * Get all resumes of the current user
 * 
 * @returns {Promise} List of resumes
 */
export const listResumes = async () => {
  try {
    const response = await API.get('/api/resume/list');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch resumes' };
  }
};
