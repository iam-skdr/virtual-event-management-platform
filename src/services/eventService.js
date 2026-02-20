const { EventModel } = require("../models/Event");
const { UserModel } = require("../models/User");
const { isEventOrganizer, isUserRegistered } = require("../utils/helpers");
const EmailService = require("./emailService");

class EventService {
  static createEvent(organizerId, eventData) {
    try {
      const organizer = UserModel.findById(organizerId);
      if (!organizer) {
        return {
          success: false,
          message: "Organizer not found",
          statusCode: 404,
        };
      }

      if (organizer.role !== "organizer") {
        return {
          success: false,
          message: "Only organizers can create events",
          statusCode: 403,
        };
      }

      const event = EventModel.create({
        ...eventData,
        organizerId,
      });

      return {
        success: true,
        message: "Event created successfully",
        data: { event },
        statusCode: 201,
      };
    } catch (error) {
      return {
        success: false,
        message: "Event creation failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static getAllEvents(filters = {}) {
    try {
      let events = EventModel.findAll();

      // Apply filters if provided
      if (filters.upcoming) {
        events = EventModel.getUpcomingEvents();
      }

      if (filters.past) {
        events = EventModel.getPastEvents();
      }

      if (filters.search) {
        events = EventModel.searchEvents(filters.search);
      }

      if (filters.organizer) {
        events = events.filter(
          (event) => event.organizerId === filters.organizer,
        );
      }

      return {
        success: true,
        data: {
          events,
          count: events.length,
        },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to retrieve events",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static getEventById(eventId) {
    try {
      const event = EventModel.findById(eventId);
      if (!event) {
        return {
          success: false,
          message: "Event not found",
          statusCode: 404,
        };
      }

      // Get organizer details
      const organizer = UserModel.findById(event.organizerId);
      const participants = event.participants
        .map((participantId) => {
          const participant = UserModel.findById(participantId);
          return participant
            ? {
                id: participant.id,
                name: participant.name,
                email: participant.email,
              }
            : null;
        })
        .filter((p) => p !== null);

      return {
        success: true,
        data: {
          event: {
            ...event,
            organizer: {
              id: organizer.id,
              name: organizer.name,
              email: organizer.email,
            },
            participants,
            availableSpots: event.maxParticipants - event.participants.length,
          },
        },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to retrieve event",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static updateEvent(eventId, userId, updateData) {
    try {
      const event = EventModel.findById(eventId);
      if (!event) {
        return {
          success: false,
          message: "Event not found",
          statusCode: 404,
        };
      }

      if (!isEventOrganizer(event, userId)) {
        return {
          success: false,
          message: "Only event organizers can update their events",
          statusCode: 403,
        };
      }

      const updatedEvent = EventModel.update(eventId, updateData);

      return {
        success: true,
        message: "Event updated successfully",
        data: { event: updatedEvent },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Event update failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static deleteEvent(eventId, userId) {
    try {
      const event = EventModel.findById(eventId);
      if (!event) {
        return {
          success: false,
          message: "Event not found",
          statusCode: 404,
        };
      }

      if (!isEventOrganizer(event, userId)) {
        return {
          success: false,
          message: "Only event organizers can delete their events",
          statusCode: 403,
        };
      }

      EventModel.delete(eventId);

      return {
        success: true,
        message: "Event deleted successfully",
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Event deletion failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static async registerForEvent(eventId, userId) {
    try {
      const event = EventModel.findById(eventId);
      if (!event) {
        return {
          success: false,
          message: "Event not found",
          statusCode: 404,
        };
      }

      const user = UserModel.findById(userId);
      if (!user) {
        return {
          success: false,
          message: "User not found",
          statusCode: 404,
        };
      }

      const result = EventModel.addParticipant(eventId, userId);

      if (result.error) {
        return {
          success: false,
          message: result.error,
          statusCode: 400,
        };
      }

      // Send confirmation email
      try {
        await EmailService.sendEventRegistrationEmail(user, result);
      } catch (emailError) {
        console.warn("Failed to send confirmation email:", emailError.message);
        // Don't fail the registration if email fails
      }

      return {
        success: true,
        message: "Successfully registered for event",
        data: { event: result },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Event registration failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static unregisterFromEvent(eventId, userId) {
    try {
      const event = EventModel.findById(eventId);
      if (!event) {
        return {
          success: false,
          message: "Event not found",
          statusCode: 404,
        };
      }

      const result = EventModel.removeParticipant(eventId, userId);

      if (result.error) {
        return {
          success: false,
          message: result.error,
          statusCode: 400,
        };
      }

      return {
        success: true,
        message: "Successfully unregistered from event",
        data: { event: result },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Event unregistration failed",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static getUserEvents(userId) {
    try {
      const registeredEvents = EventModel.findByParticipant(userId);
      const organizedEvents = EventModel.findByOrganizer(userId);

      return {
        success: true,
        data: {
          registeredEvents,
          organizedEvents,
          totalRegistered: registeredEvents.length,
          totalOrganized: organizedEvents.length,
        },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to retrieve user events",
        error: error.message,
        statusCode: 500,
      };
    }
  }

  static getEventStats() {
    try {
      const stats = EventModel.getStats();
      const userStats = UserModel.getStats();

      return {
        success: true,
        data: {
          events: stats,
          users: userStats,
        },
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to retrieve stats",
        error: error.message,
        statusCode: 500,
      };
    }
  }
}

module.exports = EventService;
