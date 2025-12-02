import express from "express";
import { sendReminderEmail } from "../controller/notifications.controller.js";

const router = express.Router();

// QStash will call this endpoint
router.post("/send", sendReminderEmail);

export default router;