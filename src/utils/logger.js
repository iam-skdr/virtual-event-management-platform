const config = require("../config/config");

const logLevels = {
  ERROR: "ERROR",
  WARN: "WARN",
  INFO: "INFO",
  DEBUG: "DEBUG",
};

class Logger {
  static log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
    };

    if (data) {
      logEntry.data = data;
    }

    if (config.NODE_ENV === "development") {
      console.log(JSON.stringify(logEntry, null, 2));
    } else {
      console.log(JSON.stringify(logEntry));
    }
  }

  static error(message, data = null) {
    this.log(logLevels.ERROR, message, data);
  }

  static warn(message, data = null) {
    this.log(logLevels.WARN, message, data);
  }

  static info(message, data = null) {
    this.log(logLevels.INFO, message, data);
  }

  static debug(message, data = null) {
    if (config.NODE_ENV === "development") {
      this.log(logLevels.DEBUG, message, data);
    }
  }
}

module.exports = Logger;
