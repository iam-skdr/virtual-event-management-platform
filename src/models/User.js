const { generateId } = require("../utils/helpers");
const { USER_ROLES } = require("../utils/constants");

class User {
  constructor({ name, email, password, role = USER_ROLES.ATTENDEE }) {
    this.id = generateId();
    this.name = name;
    this.email = email;
    this.password = password; // This will be hashed before storing
    this.role = role;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

// In-memory storage for users
const users = [];

class UserModel {
  static create(userData) {
    const user = new User(userData);
    users.push(user);
    return user;
  }

  static findAll() {
    return users;
  }

  static findById(id) {
    return users.find((user) => user.id === id);
  }

  static findByEmail(email) {
    return users.find((user) => user.email === email);
  }

  static update(id, updateData) {
    const userIndex = users.findIndex((user) => user.id === id);
    if (userIndex === -1) return null;

    users[userIndex] = {
      ...users[userIndex],
      ...updateData,
      updatedAt: new Date(),
    };

    return users[userIndex];
  }

  static delete(id) {
    const userIndex = users.findIndex((user) => user.id === id);
    if (userIndex === -1) return false;

    users.splice(userIndex, 1);
    return true;
  }

  static exists(email) {
    return users.some((user) => user.email === email);
  }

  static getStats() {
    return {
      totalUsers: users.length,
      organizers: users.filter((user) => user.role === USER_ROLES.ORGANIZER)
        .length,
      attendees: users.filter((user) => user.role === USER_ROLES.ATTENDEE)
        .length,
    };
  }
}

module.exports = { User, UserModel };
