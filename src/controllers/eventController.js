const EventService = require("../services/eventService");
const { formatResponse } = require("../utils/helpers");

class EventController {
  static createEvent(req, res) {
    try {
      const result = EventService.createEvent(req.user.id, req.body);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Event creation failed", null, [error.message]),
        );
    }
  }

  static getAllEvents(req, res) {
    try {
      const filters = {
        upcoming: req.query.upcoming === "true",
        past: req.query.past === "true",
        search: req.query.search,
        organizer: req.query.organizer,
      };

      const result = EventService.getAllEvents(filters);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Failed to retrieve events", null, [
            error.message,
          ]),
        );
    }
  }

  static getEventById(req, res) {
    try {
      const result = EventService.getEventById(req.params.id);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Failed to retrieve event", null, [
            error.message,
          ]),
        );
    }
  }

  static updateEvent(req, res) {
    try {
      const result = EventService.updateEvent(
        req.params.id,
        req.user.id,
        req.body,
      );

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Event update failed", null, [error.message]),
        );
    }
  }

  static deleteEvent(req, res) {
    try {
      const result = EventService.deleteEvent(req.params.id, req.user.id);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Event deletion failed", null, [error.message]),
        );
    }
  }

  static async registerForEvent(req, res) {
    try {
      const result = await EventService.registerForEvent(
        req.params.id,
        req.user.id,
      );

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Event registration failed", null, [
            error.message,
          ]),
        );
    }
  }

  static unregisterFromEvent(req, res) {
    try {
      const result = EventService.unregisterFromEvent(
        req.params.id,
        req.user.id,
      );

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Event unregistration failed", null, [
            error.message,
          ]),
        );
    }
  }

  static getUserEvents(req, res) {
    try {
      const result = EventService.getUserEvents(req.user.id);

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Failed to retrieve user events", null, [
            error.message,
          ]),
        );
    }
  }

  static getEventStats(req, res) {
    try {
      const result = EventService.getEventStats();

      res
        .status(result.statusCode)
        .json(formatResponse(result.success, result.message, result.data));
    } catch (error) {
      res
        .status(500)
        .json(
          formatResponse(false, "Failed to retrieve stats", null, [
            error.message,
          ]),
        );
    }
  }
}

module.exports = EventController;
