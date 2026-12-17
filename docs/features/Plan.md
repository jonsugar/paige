## Technical Foundations

- [x] Use database driver for caching.
- [ ] Use database driver for queues.
- [ ] Move pulse to require-dev as cloud has metrics built-in

## Contact Form

**Features**

- Remove the standalone page.
- Make the contact button more prominent.

**Technical**

- Migrate contact emails from queues to the deferred facade.

## Calendar

**Features**

- **Client View**
  - Show available slots
  - Show your booked slots
  - Book, Update, Cancel a slot
- **Coach View**
  - Show all booked sessions
  - Setting of available slots
  - Cancel/Move a booked session (requires notifying client)
- **Email**
  - Attach a calendar invite to the booked session email (coach and client)

**Technical**

- Need user registration and login, models, migrations and front-end

## Legal

These features require legal input.

- Terms of Service
- Privacy Policy
- Cookie Policy
- Data Retention Policy (GPDR)

## Development

- [ ] Enable Telescope, Pulse and Debugbar in production during development.
