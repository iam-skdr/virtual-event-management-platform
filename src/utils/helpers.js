const { v4: uuidv4 } = require("uuid");

/**
 * Generate a unique ID
 */
const generateId = () => {
  return uuidv4();
};

/**
 * Format response object
 */
const formatResponse = (success, message, data = null, errors = null) => {
  const response = {
    success,
    message,
  };

  if (data !== null) {
    response.data = data;
  }

  if (errors !== null) {
    response.errors = errors;
  }

  return response;
};

/**
 * Check if user is event organizer
 */
const isEventOrganizer = (event, userId) => {
  return event.organizerId === userId;
};

/**
 * Check if user is registered for event
 */
const isUserRegistered = (event, userId) => {
  return event.participants.includes(userId);
};

/**
 * Validate email format
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate date format (YYYY-MM-DD)
 */
const isValidDate = (dateString) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;

  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
};

/**
 * Validate time format (HH:MM)
 */
const isValidTime = (timeString) => {
  const regex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return regex.test(timeString);
};

/**
 * Remove sensitive data from user object
 */
const sanitizeUser = (user) => {
  const { password, ...sanitizedUser } = user;
  return sanitizedUser;
};

/**
 * Check if event date is in the future
 */
const isFutureDate = (dateString, timeString) => {
  const eventDateTime = new Date(`${dateString}T${timeString}`);
  return eventDateTime > new Date();
};

/**
 * Get pagination info
 */
const getPaginationInfo = (totalItems, page = 1, limit = 10) => {
  const totalPages = Math.ceil(totalItems / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    totalItems,
    totalPages,
    currentPage: page,
    hasNextPage,
    hasPrevPage,
    limit,
  };
};

module.exports = {
  generateId,
  formatResponse,
  isEventOrganizer,
  isUserRegistered,
  isValidEmail,
  isValidDate,
  isValidTime,
  sanitizeUser,
  isFutureDate,
  getPaginationInfo,
};
