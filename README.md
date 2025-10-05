This is a simple Express.js server that demonstrates handling different types of routes, query parameters, route parameters, and basic error handling.

How to Run the Server.

Make sure you have Node.js and Yarn installed.

Clone or download this project.

Open your terminal in the project folder and install the dependencies as below:

yarn add express

yarn add nodemon

Start the server:

yarn start


(make sure "scripts": {
    "start": "nodemon"
  }, is added to your package.json scripts.)

Open your browser or use a tool like Postman to test the routes at:

http://localhost:3000

📌 Routes
1. Home Page

GET /

Returns: "This is the home page"

2. About Page

GET /about

Returns: "This is the about page"

3. Search with Query Parameter

GET /search?name=John

Returns: "You searched for John"

If no name is provided, it asks you to include it.

4. Get User by ID (Route Parameter)

GET /users/:id

Example: /users/123

Returns: "You requested details for user with ID: 123"

5. Delete User by ID

DELETE /users/:id

Example: /users/123

Returns: "User with ID 123 deleted successfully"

⚠️ Error Handling

If you try to access a route that does not exist, the server returns:

Route not found
