const { generateId } = require("../utils/helpers");

class Event {
  constructor({
    title,
    description,
    date,
    time,
    duration,
    organizerId,
    maxParticipants = 50,
  }) {
    this.id = generateId();
    this.title = title;
    this.description = description;
    this.date = date; // YYYY-MM-DD format
    this.time = time; // HH:MM format
    this.duration = duration; // in minutes
    this.organizerId = organizerId;
    this.participants = []; // Array of user IDs
    this.maxParticipants = maxParticipants;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

// In-memory storage for events
const events = [];

class EventModel {
  static create(eventData) {
    const event = new Event(eventData);
    events.push(event);
    return event;
  }

  static findAll() {
    return events;
  }

  static findById(id) {
    return events.find((event) => event.id === id);
  }

  static findByOrganizer(organizerId) {
    return events.filter((event) => event.organizerId === organizerId);
  }

  static findByParticipant(participantId) {
    return events.filter((event) => event.participants.includes(participantId));
  }

  static update(id, updateData) {
    const eventIndex = events.findIndex((event) => event.id === id);
    if (eventIndex === -1) return null;

    events[eventIndex] = {
      ...events[eventIndex],
      ...updateData,
      updatedAt: new Date(),
    };

    return events[eventIndex];
  }

  static delete(id) {
    const eventIndex = events.findIndex((event) => event.id === id);
    if (eventIndex === -1) return false;

    events.splice(eventIndex, 1);
    return true;
  }

  static addParticipant(eventId, userId) {
    const event = this.findById(eventId);
    if (!event) return null;

    if (event.participants.includes(userId)) {
      return { error: "User already registered" };
    }

    if (event.participants.length >= event.maxParticipants) {
      return { error: "Event is full" };
    }

    event.participants.push(userId);
    event.updatedAt = new Date();
    return event;
  }

  static removeParticipant(eventId, userId) {
    const event = this.findById(eventId);
    if (!event) return null;

    const participantIndex = event.participants.indexOf(userId);
    if (participantIndex === -1) {
      return { error: "User not registered for this event" };
    }

    event.participants.splice(participantIndex, 1);
    event.updatedAt = new Date();
    return event;
  }

  static getUpcomingEvents() {
    const now = new Date();
    return events.filter((event) => {
      const eventDateTime = new Date(`${event.date}T${event.time}`);
      return eventDateTime > now;
    });
  }

  static getPastEvents() {
    const now = new Date();
    return events.filter((event) => {
      const eventDateTime = new Date(`${event.date}T${event.time}`);
      return eventDateTime <= now;
    });
  }

  static getStats() {
    const now = new Date();
    const upcoming = events.filter((event) => {
      const eventDateTime = new Date(`${event.date}T${event.time}`);
      return eventDateTime > now;
    });
    const past = events.filter((event) => {
      const eventDateTime = new Date(`${event.date}T${event.time}`);
      return eventDateTime <= now;
    });

    return {
      totalEvents: events.length,
      upcomingEvents: upcoming.length,
      pastEvents: past.length,
      totalParticipants: events.reduce(
        (sum, event) => sum + event.participants.length,
        0,
      ),
    };
  }

  static searchEvents(query) {
    const searchQuery = query.toLowerCase();
    return events.filter(
      (event) =>
        event.title.toLowerCase().includes(searchQuery) ||
        event.description.toLowerCase().includes(searchQuery),
    );
  }
}

module.exports = { Event, EventModel };
