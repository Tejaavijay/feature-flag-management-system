const mongoose = require("mongoose");

const featureFlagSchema = new mongoose.Schema({
    featureKey: {
        type: String,
        required: true,
    },

    enabled: {
        type: Boolean,
        default: false,
    },

    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
    },
});

module.exports = mongoose.model("FeatureFlag", featureFlagSchema);