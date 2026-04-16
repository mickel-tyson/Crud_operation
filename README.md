1. MySQL CRUD API - Users Management System

A REST API built with Node.js, Express, and MySQL for managing users with full CRUD operations.

2. Features

- Create, Read, Update, Delete users
- Email validation and duplicate prevention
- Pagination and search functionality
- Clean architecture with controllers, services, and routes separation
- Environment variable configuration

3. Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm 

* Setup

1. Clone the repository
   git clone <your-repo-url>
   cd mysql-crud-api
   

2. Install dependencies
   

3. Database Setup
   - Create a MySQL database named `crud_db`
   - Update the `.env` file with my MySQL credentials

4. Environment Variables
   Create a `.env` file in the root directory:
   
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=crud_db
   PORT=3000
   ```

5. Start the server
   ```bash
   npm start
   ```
   For development with auto-restart:
   ```bash
   npm run dev
   ```

 API Endpoints

* Create User
- **POST** `/api/users`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25
  }
  ```

 Get All Users
- **GET** `/api/users`
- **Query Parameters:**
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Items per page (default: 10)
  - `search` (optional): Search by name or email

 Get Single User
- **GET** `/api/users/:id`

 Update User
- **PUT** `/api/users/:id`
- **Body:** Same as create user

 Delete User
- **DELETE** `/api/users/:id`

* Project Structure

```
src/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   └── userController.js    # Request/response handling
├── services/
│   └── userService.js       # Business logic and database operations
├── routes/
│   └── userRoutes.js        # API routes
├── db/
│   └── init.js              # Database initialization
├── middleware/
│   ├── validation.js        # Input validation
│   └── errorHandler.js      # Error handling
├── app.js                   # Express app setup
└── server.js                # Server startup
```

* Technologies Used

- Node.js** - Runtime environment
- Express.js** - Web framework
- MySQL2** - MySQL client
- Joi** - Data validation
- dotenv** - Environment variable management

* Error Handling

The API includes comprehensive error handling for:
- Invalid input data
- Duplicate email addresses
- Non-existent users
- Database connection issues

* Testing

i used the Postman to test the API endpoints. and import the provided collection or manually test each endpoint.