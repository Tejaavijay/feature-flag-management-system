const express = require("express");

const FeatureFlag = require("../models/FeatureFlag");

const router = express.Router();


// CREATE FEATURE FLAG
router.post("/create", async (req, res) => {

    try {

        const { featureKey, enabled, organizationId } = req.body;

        const feature = await FeatureFlag.create({
            featureKey,
            enabled,
            organizationId,
        });

        res.status(201).json({
            message: "Feature flag created",
            feature,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});


// GET FEATURES BY ORGANIZATION
router.get("/:organizationId", async (req, res) => {

    try {

        const features = await FeatureFlag.find({
            organizationId: req.params.organizationId,
        });

        res.json(features);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});


// CHECK FEATURE STATUS
router.post("/check", async (req, res) => {

    try {

        const { featureKey, organizationId } = req.body;

        const feature = await FeatureFlag.findOne({
            featureKey,
            organizationId,
        });

        if (!feature) {
            return res.status(404).json({
                message: "Feature not found",
            });
        }

        res.json({
            featureKey: feature.featureKey,
            enabled: feature.enabled,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;