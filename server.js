const express = require("express");

const app = express();

app.use(express.json());


// Sample Data

let users = [

    {
        id: 1,
        name: "Rahul",
        email: "rahul@example.com",
        age: 25
    },

    {
        id: 2,
        name: "Aditi",
        email: "aditi@example.com",
        age: 17
    }

];


// Home Route

app.get("/", (req, res) => {

    res.send("Welcome to User Management REST API");

});


// GET All Users

app.get("/users", (req, res) => {

    res.json(users);

});


// GET User By ID

app.get("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {

        return res.status(404).json({
            message: "User not found"
        });

    }

    res.json(user);

});


// POST Add User

app.post("/users", (req, res) => {

    const { name, email, age } = req.body;

    if (!name || !email || age === undefined) {

        return res.status(400).json({
            message: "Name, Email and Age are required"
        });

    }

    const newUser = {

        id: users.length + 1,

        name,

        email,

        age

    };

    users.push(newUser);

    res.status(201).json(newUser);

});


// PUT Update User

app.put("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {

        return res.status(404).json({
            message: "User not found"
        });

    }

    user.name = req.body.name || user.name;

    user.email = req.body.email || user.email;

    user.age = req.body.age || user.age;

    res.json(user);

});


// DELETE User

app.delete("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {

        return res.status(404).json({
            message: "User not found"
        });

    }

    users = users.filter(u => u.id !== id);

    res.json({

        message: "User deleted successfully"

    });

});


// Search Users

app.get("/users/search", (req, res) => {

    const name = req.query.name;

    const result = users.filter(user =>

        user.name.toLowerCase() === name.toLowerCase()

    );

    res.json(result);

});


// Adults Only

app.get("/users/adults", (req, res) => {

    const adults = users.filter(user =>

        user.age >= 18

    );

    res.json(adults);

});


// Emails Only

app.get("/users/emails", (req, res) => {

    const emails = users.map(user => ({

        email: user.email

    }));

    res.json(emails);

});


// 404 Route

app.use((req, res) => {

    res.status(404).json({

        message: "Route Not Found"

    });

});


// Start Server

app.listen(3000, () => {

    console.log("REST API running at http://localhost:3000");

});