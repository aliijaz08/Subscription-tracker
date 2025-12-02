import mongoose from "mongoose";

// Creating Subscription Schema
const subscriptionSchema = new mongoose.Schema({

    // Name of subscription
    name: {
        type: String,
        required: [true, "Subscription name is required"],
        trim: true,
        minlength: 2,
        maxlength: 100,
    },

    // Price of subscription
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price cannot be negative"],
    },

    // Currency type
    currency: {
        type: String,
        enum: ["USD", "EUR", "GBP", "INR", "JPY"],
        default: "USD",
    },

    // Frequency of subscription
    frequency: {
        type: String,
        enum: ["monthly", "yearly", "weekly"],
        default: "monthly",
    },

    // Category of subscription
    category: {
        type: String,
        enum: ["sports", "news", "entertainment", "health", "technology", "education", "other"],
    },

    // Payment method used
    paymentMethod: {
        type: String,
        required: [true, "Payment method is required"],
        trim: true,
    },

    // Current status of subscription
    status: {
        type: String,
        enum: ["active", "expired", "canceled"],
        default: "active", // ✅ THIS IS THE KEY FIX
    },

    // Starting date of subscription
    startDate: {
        type: Date,
        required: [true, "Start date is required"],
        validate: {
            validator: (value) => value <= new Date(),
            message: "Start date cannot be in the future",
        },
    },

    // Renewal date of subscription
    renewalDate: {
        type: Date,
        required: [true, "Renewal date is required"],
        validate: {
            validator: function (value) {
                return value > this.startDate;
            },
            message: "Renewal date must be after start date",
        },
    },

    // Reference of user
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User reference is required"],
    },

}, { timestamps: true });


// Auto-calculate renewal date if missing
subscriptionSchema.pre("save", function (next) {

    if (!this.renewalDate) {
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365,
        };

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }

    // Check if renewal date has passed
    if (this.renewalDate < new Date()) {
        this.status = "expired";
    } else if (!this.status) {
        // Set to active if not already set and not expired
        this.status = "active";
    }

    next();
});

export const Subscription = mongoose.model("Subscription", subscriptionSchema);