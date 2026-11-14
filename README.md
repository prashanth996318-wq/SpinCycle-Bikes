# SpinCycle Bikes API

## Project Overview
SpinCycle Bikes is a campus bike-sharing management system built using Node.js, Express.js and SQLite.

The system manages bikes, riders and rentals.

## Technologies Used
- Node.js
- Express.js
- SQLite
- Postman

## Database Tables
1. Riders
2. Bikes
3. Rentals

## API Features

### Bikes
- Get all bikes
- Get bike by ID
- Add a new bike
- Update bike details
- Delete a bike
- Search bikes by type

### Rentals
- Get all rental details using JOIN
- Get rental details by ID
- Display rider and bike information

## Bike Validation

Allowed bike types:
- Road
- Mountain
- Electric

Validation tests:
- Add bike with Road – 201 Created
- Add bike with Other – 400 Bad Request
- Update bike to Mountain – 200 OK

## API Base URL
`http://localhost:3000`

## Running the Project
1. Install Node.js.
2. Open the project folder in VS Code.
3. Install dependencies using `npm install`.
4. Start the Express server using the start command configured in package.json.
5. Test the API endpoints using Postman.

## API Testing
Postman collection: SpinCycle Bikes API Testing

The collection contains requests for bike CRUD operations, bike search, rental JOIN and rental lookup.

## Project Outcome
The project provides a REST API for managing campus bikes and tracking rentals using an SQLite database.