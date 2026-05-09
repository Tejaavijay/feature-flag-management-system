const express = require("express");

const Organization = require("../models/Organization");

const router = express.Router();


// CREATE ORGANIZATION
router.post("/create", async (req, res) => {

    try {

        const { name } = req.body;

        const organization = await Organization.create({
            name,
        });

        res.status(201).json({
            message: "Organization created",
            organization,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});


// GET ALL ORGANIZATIONS
router.get("/", async (req, res) => {

    try {

        const organizations = await Organization.find();

        res.json(organizations);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;