# Virtual Event Management Platform

A comprehensive backend system for managing virtual events with user authentication, event scheduling, and participant management.

## Features

- **User Authentication**: Secure registration and login using bcrypt and JWT
- **Event Management**: Create, update, delete, and view events (organizers only)
- **Participant Management**: Users can register for events and manage their registrations
- **Email Notifications**: Automatic email confirmation upon event registration
- **RESTful API**: Complete set of endpoints for all functionalities
- **In-Memory Storage**: Fast data access using in-memory data structures
- **Security**: Rate limiting, CORS, and input validation

## Technologies Used

- **Node.js** with **Express.js** framework
- **bcryptjs** for password hashing
- **jsonwebtoken** (JWT) for authentication
- **nodemailer** for email notifications
- **joi** and **express-validator** for input validation
- **helmet** for security headers
- **express-rate-limit** for API rate limiting

## Project Structure

```
src/
├── controllers/        # Route controllers
│   ├── authController.js
│   ├── eventController.js
│   └── userController.js
├── middleware/         # Custom middleware
│   ├── auth.js
│   ├── validation.js
│   └── rateLimiter.js
├── models/            # Data models
│   ├── User.js
│   └── Event.js
├── routes/            # API routes
│   ├── auth.js
│   ├── events.js
│   └── users.js
├── services/          # Business logic
│   ├── authService.js
│   ├── eventService.js
│   └── emailService.js
├── utils/             # Utility functions
│   ├── constants.js
│   ├── helpers.js
│   └── logger.js
├── config/            # Configuration
│   └── config.js
└── app.js             # Application entry point
```

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h

# Email configuration (for Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Events

- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get specific event
- `POST /api/events` - Create new event (organizers only)
- `PUT /api/events/:id` - Update event (organizers only)
- `DELETE /api/events/:id` - Delete event (organizers only)
- `POST /api/events/:id/register` - Register for an event
- `DELETE /api/events/:id/unregister` - Unregister from an event

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/events` - Get user's registered events

## Usage

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

### Testing

```bash
npm run test
```

## API Usage Examples

### User Registration

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "attendee"
  }'
```

### User Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Event (Organizer only)

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Virtual Conference 2024",
    "description": "Annual technology conference",
    "date": "2024-12-15",
    "time": "10:00",
    "duration": 180,
    "maxParticipants": 100
  }'
```

### Register for Event

```bash
curl -X POST http://localhost:3000/api/events/1/register \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Data Models

### User

- id (string): Unique identifier
- name (string): User's full name
- email (string): User's email address
- password (string): Hashed password
- role (string): "organizer" or "attendee"
- createdAt (Date): Registration timestamp

### Event

- id (string): Unique identifier
- title (string): Event title
- description (string): Event description
- date (string): Event date (YYYY-MM-DD)
- time (string): Event time (HH:MM)
- duration (number): Duration in minutes
- organizerId (string): ID of the organizer
- participants (array): List of registered participant IDs
- maxParticipants (number): Maximum allowed participants
- createdAt (Date): Creation timestamp

## Security Features

- Password hashing using bcrypt
- JWT-based authentication
- Input validation and sanitization
- Rate limiting to prevent abuse
- CORS configuration
- Security headers with Helmet
- Role-based access control

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

## Success Responses

All successful API responses follow this format:

```json
{
  "success": true,
  "message": "Success message",
  "data": {
    /* Response data */
  }
}
```

## Testing

The project includes comprehensive tests for:

- Authentication endpoints
- Event management
- Participant registration
- Input validation
- Error handling

Run tests with:

```bash
npm run test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.
