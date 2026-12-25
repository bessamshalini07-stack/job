# Job Board – Saved Jobs Feature

A small internship job board built as an insiderOne work sample. The jobs and companies displayed are fictional.

## Features Built

- Display available internship jobs.
- Search jobs by title, company, and location.
- Save jobs using the Save button.
- View saved jobs in a separate Saved Jobs section.
- Remove saved jobs.
- Prevent duplicate saved jobs.
- Handle unknown job IDs with clear error responses.
- Store saved job IDs in a JSON file so they persist on the server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all jobs |
| GET | `/api/saved` | Get saved jobs |
| POST | `/api/saved` | Save a job |
| DELETE | `/api/saved/:jobId` | Remove a saved job |

## Requirements

- Node.js 20 or newer.
- No external packages required.

## How to Run

Start the application:

```bash
npm start
```

Open the application in your browser:

```text
http://localhost:3000
```

## How to Run Tests

Run the automated tests:

```bash
npm test
```

The tests use Node.js's built-in test runner.

### Test Results

- Loads jobs successfully.
- Searches jobs correctly.
- Handles unknown job IDs.
- Saves jobs successfully.
- Prevents duplicate saved jobs.
- Removes saved jobs successfully.

All 4 tests passed.

## Technical Decision

I used a JSON file (`data/saved.json`) to store saved job IDs instead of using browser localStorage. This keeps saved jobs on the server and allows them to persist across browser sessions.

## Next Improvement

I would improve the application by adding user accounts so each user can maintain their own saved jobs.

## AI Assistance Disclosure

AI assistance was used to help draft parts of the server-side implementation, frontend changes, automated tests, and documentation. I integrated the changes, ran the application, tested the Save and Remove functionality, and verified that all 4 automated tests passed.