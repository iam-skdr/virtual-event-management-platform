module.exports = {
  USER_ROLES: {
    ORGANIZER: "organizer",
    ATTENDEE: "attendee",
  },

  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
  },

  ERROR_MESSAGES: {
    INVALID_CREDENTIALS: "Invalid email or password",
    UNAUTHORIZED: "Access denied. No token provided",
    INVALID_TOKEN: "Invalid token",
    FORBIDDEN: "Access denied. Insufficient permissions",
    USER_EXISTS: "User already exists",
    USER_NOT_FOUND: "User not found",
    EVENT_NOT_FOUND: "Event not found",
    EVENT_FULL: "Event is full",
    ALREADY_REGISTERED: "You are already registered for this event",
    NOT_REGISTERED: "You are not registered for this event",
    VALIDATION_ERROR: "Validation error",
    INTERNAL_ERROR: "Internal server error",
  },

  SUCCESS_MESSAGES: {
    USER_REGISTERED: "User registered successfully",
    LOGIN_SUCCESS: "Login successful",
    EVENT_CREATED: "Event created successfully",
    EVENT_UPDATED: "Event updated successfully",
    EVENT_DELETED: "Event deleted successfully",
    REGISTRATION_SUCCESS: "Successfully registered for event",
    UNREGISTRATION_SUCCESS: "Successfully unregistered from event",
    PROFILE_UPDATED: "Profile updated successfully",
  },

  EMAIL_TEMPLATES: {
    REGISTRATION_SUBJECT: "Event Registration Confirmation",
    REGISTRATION_BODY: (userName, eventTitle, eventDate, eventTime) => `
      Dear ${userName},
      
      You have successfully registered for the event "${eventTitle}".
      
      Event Details:
      - Date: ${eventDate}
      - Time: ${eventTime}
      
      We look forward to seeing you at the event!
      
      Best regards,
      Event Management Team
    `,
  },
};
