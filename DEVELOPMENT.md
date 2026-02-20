# Virtual Event Management Platform - Development Guide

## Quick Start

1. **Clone and Setup:**
   ```bash
   git clone <repository-url>
   cd virtual-event-management
   npm install
   ```

2. **Environment Configuration:**
   ```bash
   cp .env.example .env
   # Edit .env with your email configuration
   ```

3. **Run the Application:**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start

   # Run tests
   npm test
   ```

## Testing the API

### 1. Register Users
```bash
# Register an organizer
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Organizer",
    "email": "john@organizer.com",
    "password": "Password123",
    "role": "organizer"
  }'

# Register an attendee
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Attendee",
    "email": "jane@attendee.com", 
    "password": "Password123",
    "role": "attendee"
  }'
```

### 2. Login and Get Token
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@organizer.com",
    "password": "Password123"
  }'
```

### 3. Create Event (Organizers Only)
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN" \
  -d '{
    "title": "Tech Conference 2026",
    "description": "Annual technology conference with latest trends",
    "date": "2026-12-15",
    "time": "09:00",
    "duration": 480,
    "maxParticipants": 100
  }'
```

### 4. View Events
```bash
# Get all events
curl http://localhost:3000/api/events

# Get specific event
curl http://localhost:3000/api/events/EVENT_ID

# Filter upcoming events
curl "http://localhost:3000/api/events?upcoming=true"
```

### 5. Register for Event
```bash
curl -X POST http://localhost:3000/api/events/EVENT_ID/register \
  -H "Authorization: Bearer YOUR_ATTENDEE_TOKEN"
```

## Architecture Overview

```
src/
├── app.js                 # Application entry point
├── config/
│   └── config.js          # Configuration settings
├── controllers/           # Request handlers
│   ├── authController.js
│   └── eventController.js
├── middleware/            # Custom middleware
│   ├── auth.js            # Authentication middleware
│   └── validation.js      # Input validation
├── models/                # Data models (in-memory)
│   ├── User.js
│   └── Event.js
├── routes/                # API route definitions
│   ├── auth.js
│   ├── events.js
│   └── users.js
├── services/              # Business logic
│   ├── authService.js
│   ├── emailService.js
│   └── eventService.js
└── utils/                 # Utility functions
    ├── constants.js
    ├── helpers.js
    └── logger.js
```

## Features Implemented ✅

- **User Authentication**
  - Registration with role-based access (organizer/attendee)
  - Login with JWT tokens
  - Password hashing with bcrypt
  - Profile management

- **Event Management**
  - CRUD operations for events (organizers only)
  - Event registration/unregistration
  - Participant management
  - Event filtering and search

- **Email Notifications**
  - Welcome emails for new users
  - Registration confirmation emails
  - Configurable email templates

- **Security**
  - Rate limiting
  - CORS configuration
  - Input validation and sanitization
  - JWT authentication
  - Role-based authorization

- **API Features**
  - RESTful endpoints
  - Comprehensive error handling
  - Request validation
  - Consistent response format

## Testing Coverage

- ✅ Authentication endpoints
- ✅ Event management
- ✅ User registration and login
- ✅ Authorization and permissions
- ✅ Input validation
- ✅ Error handling scenarios

## Production Deployment Checklist

1. **Security:**
   - [ ] Change JWT secret in production
   - [ ] Configure proper CORS origins
   - [ ] Set up HTTPS
   - [ ] Configure rate limiting appropriately

2. **Email:**
   - [ ] Set up production email service
   - [ ] Configure SMTP credentials
   - [ ] Test email delivery

3. **Monitoring:**
   - [ ] Set up logging service
   - [ ] Configure error tracking
   - [ ] Set up health monitoring

4. **Database (Optional Enhancement):**
   - [ ] Migrate from in-memory to persistent database
   - [ ] Set up database backups
   - [ ] Configure connection pooling

## Next Steps for Enhancement

1. **Database Integration:** Replace in-memory storage with MongoDB/PostgreSQL
2. **File Uploads:** Add support for event images
3. **Real-time Features:** WebSocket integration for live updates
4. **Calendar Integration:** Export events to calendar applications
5. **Admin Panel:** Web interface for system administration
6. **Analytics:** Event and user analytics dashboard
7. **Payment Integration:** Paid event support
8. **Mobile App:** React Native companion app
