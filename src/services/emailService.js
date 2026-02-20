const nodemailer = require("nodemailer");
const config = require("../config/config");
const { EMAIL_TEMPLATES } = require("../utils/constants");
const Logger = require("../utils/logger");

class EmailService {
  static createTransporter() {
    return nodemailer.createTransporter({
      host: config.EMAIL.HOST,
      port: config.EMAIL.PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: config.EMAIL.USER,
        pass: config.EMAIL.PASS,
      },
    });
  }

  static async sendEventRegistrationEmail(user, event) {
    try {
      // Skip if email is not configured
      if (!config.EMAIL.USER || !config.EMAIL.PASS) {
        Logger.warn(
          "Email service not configured, skipping email notification",
        );
        return;
      }

      const transporter = this.createTransporter();

      const mailOptions = {
        from: config.EMAIL.FROM,
        to: user.email,
        subject: EMAIL_TEMPLATES.REGISTRATION_SUBJECT,
        text: EMAIL_TEMPLATES.REGISTRATION_BODY(
          user.name,
          event.title,
          event.date,
          event.time,
        ),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2c3e50;">Event Registration Confirmation</h2>
            
            <p>Dear <strong>${user.name}</strong>,</p>
            
            <p>You have successfully registered for the event:</p>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
              <h3 style="color: #2c3e50; margin-top: 0;">${event.title}</h3>
              <p><strong>Description:</strong> ${event.description}</p>
              <p><strong>Date:</strong> ${event.date}</p>
              <p><strong>Time:</strong> ${event.time}</p>
              <p><strong>Duration:</strong> ${event.duration} minutes</p>
            </div>
            
            <p>We look forward to seeing you at the event!</p>
            
            <p>Best regards,<br>
            <strong>Event Management Team</strong></p>
            
            <hr style="border: 1px solid #eee; margin: 30px 0;">
            <p style="color: #7f8c8d; font-size: 12px;">
              This is an automated message. Please do not reply to this email.
            </p>
          </div>
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      Logger.info("Registration confirmation email sent", {
        messageId: info.messageId,
        userEmail: user.email,
        eventTitle: event.title,
      });

      return info;
    } catch (error) {
      Logger.error("Failed to send registration email", {
        error: error.message,
        userEmail: user.email,
        eventId: event.id,
      });
      throw error;
    }
  }

  static async sendWelcomeEmail(user) {
    try {
      // Skip if email is not configured
      if (!config.EMAIL.USER || !config.EMAIL.PASS) {
        Logger.warn("Email service not configured, skipping welcome email");
        return;
      }

      const transporter = this.createTransporter();

      const mailOptions = {
        from: config.EMAIL.FROM,
        to: user.email,
        subject: "Welcome to Virtual Event Management Platform",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2c3e50;">Welcome to Virtual Event Management!</h2>
            
            <p>Dear <strong>${user.name}</strong>,</p>
            
            <p>Thank you for joining our Virtual Event Management Platform! We're excited to have you as part of our community.</p>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
              <h3 style="color: #2c3e50; margin-top: 0;">Getting Started</h3>
              <p>As a <strong>${user.role}</strong>, you can:</p>
              ${
                user.role === "organizer"
                  ? "<ul><li>Create and manage events</li><li>View participant lists</li><li>Update event details</li></ul>"
                  : "<ul><li>Browse available events</li><li>Register for events</li><li>Manage your registrations</li></ul>"
              }
            </div>
            
            <p>Start exploring events and connecting with others in your community!</p>
            
            <p>Best regards,<br>
            <strong>Event Management Team</strong></p>
            
            <hr style="border: 1px solid #eee; margin: 30px 0;">
            <p style="color: #7f8c8d; font-size: 12px;">
              This is an automated message. Please do not reply to this email.
            </p>
          </div>
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      Logger.info("Welcome email sent", {
        messageId: info.messageId,
        userEmail: user.email,
      });

      return info;
    } catch (error) {
      Logger.error("Failed to send welcome email", {
        error: error.message,
        userEmail: user.email,
      });
      throw error;
    }
  }

  static async testEmailConfig() {
    try {
      const transporter = this.createTransporter();
      await transporter.verify();
      Logger.info("Email configuration is valid");
      return true;
    } catch (error) {
      Logger.error("Email configuration test failed", { error: error.message });
      return false;
    }
  }
}

module.exports = EmailService;
