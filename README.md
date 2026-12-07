# iCloud MCP Server v2.0.0

A modular Model Context Protocol (MCP) server that enables Claude to interact with your iCloud account. This version is deployed as a Vercel serverless function and provides a unified interface for Email, Calendar, and Contacts.

## Features

- **Email**: Read, search, mark as read, and **send emails** (via IMAP/SMTP).
- **Calendar**: List upcoming events, create new events, and delete events (via CalDAV).
- **Contacts**: List, search, read, and create contacts (via CardDAV).
- **Modular Architecture**: Clean separation of concerns with dedicated clients for each service.

## Configuration

The server requires the following environment variables:

- `ICLOUD_EMAIL`: Your full iCloud email address (e.g., `user@icloud.com`).
- `ICLOUD_APP_PASSWORD`: An app-specific password generated at [appleid.apple.com](https://appleid.apple.com).
- `MCP_API_KEY`: Bearer key every client request must present as
  `Authorization: Bearer <key>`. Required: with no key configured the
  endpoint refuses all requests. Generate a long random value and keep
  it in a password manager. The legacy `POKE_API_KEY` name also works.
- `ACCESS_LEVEL`: `read-only-email` (default) exposes only
  `list-emails`, `read-email`, `search-emails` and `list-folders`.
  Set to `full` to expose send, calendar, contacts and delete tools.

## Deployment

This server is optimized for deployment on **Vercel** as a serverless function. The entry point is `api/mcp.js`.

## Tool Summary

### Email
- `list-emails`: Lists recent emails from a folder.
- `read-email`: Gets full content of an email.
- `send-email`: Sends a new email via SMTP.
- `search-emails`: Search by query, sender, or subject.
- `mark-as-read`: Toggle seen status.
- `list-folders`: List all mailbox folders.

### Calendar
- `list-events`: Show upcoming events.
- `create-event`: Add a new event to a calendar.
- `delete-event`: Remove an event.
- `list-calendars`: List all available calendars.

### Contacts
- `list-contacts`: List your address book.
- `search-contacts`: Find contacts by name or info.
- `read-contact`: Get detailed contact cards.
- `create-contact`: Add a new contact.
- `delete-contact`: Remove a contact.
