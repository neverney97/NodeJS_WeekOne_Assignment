/*
This defines the port number where the server will listen for requests.
3000 is a common choice for development servers
*/
const PORT = 3000;

/*
This line imports the express module, making its functionality available in the code.
It's a standard practice in Node.js to import external libraries at the top of a file using require().
*/
const express = require("express");

/*
This imports Node.js’s built-in path module, which provides utilities for working with file and directory paths.
By assigning it to path, I can use its functions in the code.
*/
const path = require("path");

/*
Defining the server by calling express().
This creates an Express application instance which can be used to define routes.
*/
const server = express();

/* ===========================
   CONTROLLERS
   =========================== */

// controller for the home page
const homePage = (req, res) => {
    res.send("This is the home page");
};

// controller for the about page
const aboutPage = (req, res) => {
    res.send("This is the about page");
};

// controller for search page with query parameters
// Example: /search?name=Emma
const searchPage = (req, res) => {
    const name = req.query.name;
    if (!name) {
        return res.send("Please provide a name in the query string, e.g. /search?name=John");
    }
    res.send(`You searched for ${name}`);
};

// controller with route parameters
// Example: /users/123
const getUserById = (req, res) => {
    const id = req.params.id;
    res.send(`You requested details for user with ID: ${id}`);
};

// controller for deleting a user
// Example: DELETE /users/123
const deleteUser = (req, res) => {
    const id = req.params.id;
    res.send(`User with ID ${id} deleted successfully`);
};

/* ===========================
   ROUTES
   =========================== */

// route for the home page
server.get("/", homePage);

// route for the about page
server.get("/about", aboutPage);

// route using query parameter
server.get("/search", searchPage);

// route using route parameter
server.get("/users/:id", getUserById);

// route to delete a user
server.delete("/users/:id", deleteUser);

/*
   ERROR HANDLING
 */
server.use((req, res) => {
    res.status(404).send("Route not found");
});

/*
   START SERVER
*/
// live server
server.listen(3000, "localhost", () => console.log("server is live at port 3000"));