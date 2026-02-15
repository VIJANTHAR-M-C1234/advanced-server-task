const express = require("express");
const router = express.Router();

const cache = require("../cache/cache");
const jobQueue = require("../jobs/jobQueue");

// Fake database
let users = [
    { id: 1, name: "VJ" },
    { id: 2, name: "Arun" }
];

// GET users with caching
router.get("/", async (req, res) => {

    const cached = await cache.get("users");

    if (cached) {
        console.log("Serving from cache");
        return res.json(JSON.parse(cached));
    }

    console.log("Serving from database");

    await cache.set("users", JSON.stringify(users));

    res.json(users);
});

// POST new user with background job
router.post("/", async (req, res) => {

    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    await cache.del("users");

    await jobQueue.add(newUser);

    res.json({
        message: "User added",
        user: newUser
    });

});

module.exports = router;
