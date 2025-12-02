import express from "express";
import { triggerSubscriptionReminder } from "../controller/workflows.controller.js";

const router = express.Router();

// Route to manually trigger the workflow
router.post("/trigger", triggerSubscriptionReminder);

// Note: The workflow endpoint is handled by Upstash directly, not through Express
// You'll configure this in your Upstash console or via their SDK

export default router;