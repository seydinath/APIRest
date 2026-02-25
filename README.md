# API REST - User Management System

A RESTful API built with Node.js, Express, and MongoDB (Mongoose) for managing user data. This API provides complete CRUD operations for creating, reading, updating, and deleting users.

## Project Structure

```
APIRest/
|-- config/
|   |-- .env                 # Environment configuration file
|-- models/
|   |-- User.js              # Mongoose User model and schema
|-- node_modules/            # NPM dependencies
|-- server.js                # Main Express server with all routes
|-- package.json             # Project metadata and dependencies
|-- package-lock.json        # Locked dependency versions
|-- README.md                # This file
```

## Requirements

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (local installation or MongoDB Atlas account)

## Installation

1. Clone or navigate to the project directory:

```bash
cd APIRest
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables in `config/.env`:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/apirest
NODE_ENV=development
```

For MongoDB Atlas, replace MONGODB_URI with your connection string:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/apirest
```

## Running the Server

### Development mode (with auto-reload):

First, install nodemon globally or locally:

```bash
npm install --save-dev nodemon
npm run dev
```

### Production mode:

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### 1. Get All Users

**Endpoint:** `GET /users`

**Description:** Retrieve all users from the database.

**Response:**

```json
{
  "status": "success",
  "message": "Users retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "age": 30,
      "createdAt": "2026-02-25T10:00:00.000Z",
      "updatedAt": "2026-02-25T10:00:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane@example.com",
      "age": 28,
      "createdAt": "2026-02-25T10:05:00.000Z",
      "updatedAt": "2026-02-25T10:05:00.000Z"
    }
  ]
}
```

### 2. Create a New User

**Endpoint:** `POST /users`

**Description:** Add a new user to the database.

**Request Body:**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "age": 30
}
```

**Response:**

```json
{
  "status": "success",
  "message": "User created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 30,
    "createdAt": "2026-02-25T10:00:00.000Z",
    "updatedAt": "2026-02-25T10:00:00.000Z"
  }
}
```

### 3. Update a User by ID

**Endpoint:** `PUT /users/:id`

**Description:** Update an existing user's information.

**Request Body (partial update):**

```json
{
  "firstName": "Jonathan",
  "age": 31
}
```

**Response:**

```json
{
  "status": "success",
  "message": "User updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "Jonathan",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 31,
    "createdAt": "2026-02-25T10:00:00.000Z",
    "updatedAt": "2026-02-25T10:30:00.000Z"
  }
}
```

### 4. Delete a User by ID

**Endpoint:** `DELETE /users/:id`

**Description:** Remove a user from the database.

**Response:**

```json
{
  "status": "success",
  "message": "User deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "age": 30,
    "createdAt": "2026-02-25T10:00:00.000Z",
    "updatedAt": "2026-02-25T10:00:00.000Z"
  }
}
```

## Testing with Postman

1. Download and install Postman from https://www.postman.com/downloads/

2. Create a new collection for the API

3. Import or create the following requests:

#### GET All Users
- Method: GET
- URL: http://localhost:3000/users
- Click Send

#### POST New User
- Method: POST
- URL: http://localhost:3000/users
- Headers: Content-Type: application/json
- Body (raw JSON):
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice@example.com",
  "age": 25
}
```
- Click Send

#### PUT Update User
- Method: PUT
- URL: http://localhost:3000/users/[USER_ID]
  (Replace [USER_ID] with the actual user ID from GET response)
- Headers: Content-Type: application/json
- Body (raw JSON):
```json
{
  "firstName": "Alicia",
  "age": 26
}
```
- Click Send

#### DELETE User
- Method: DELETE
- URL: http://localhost:3000/users/[USER_ID]
  (Replace [USER_ID] with the actual user ID)
- Click Send

## User Schema

The User model includes the following fields:

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| firstName | String | Yes | Trimmed, user's first name |
| lastName | String | Yes | Trimmed, user's last name |
| email | String | Yes | Unique, lowercase, valid email format |
| age | Number | No | Must be between 0 and 150 |
| createdAt | Date | Auto | Timestamp of creation |
| updatedAt | Date | Auto | Timestamp of last update |

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- **400 Bad Request**: Missing required fields or invalid data
- **404 Not Found**: Requested user does not exist
- **409 Conflict**: Email already exists in database
- **500 Internal Server Error**: Server-side error

Example error response:

```json
{
  "status": "error",
  "message": "User not found",
  "error": "Error details"
}
```

## Dependencies

- **express**: Web framework for Node.js
- **mongoose**: MongoDB object modeling tool
- **dotenv**: Load environment variables from .env file

## Development Dependencies (Optional)

- **nodemon**: Automatically restart server on file changes

Install it with:

```bash
npm install --save-dev nodemon
```

## API Documentation Note

The API accepts JSON requests and returns JSON responses. Always set the Content-Type header to application/json when sending POST and PUT requests.

## License

ISC

## Author

Developed as part of the REST API learning project.
