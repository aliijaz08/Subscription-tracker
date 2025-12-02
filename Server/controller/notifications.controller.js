import nodemailer from "nodemailer";
import { Email_Pass, Email_User } from "../config/env.js";
import { Subscription } from "../models/subscription.model.js";
import { emailTemplates } from "../utils/email.templates.js";
import dayjs from "dayjs";

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: Email_User,
    pass: Email_Pass,
  },
});

export const sendReminderEmail = async (req, res) => {
  try {
    const { subscriptionId, daysBefore, userEmail, userName, serviceName } = req.body;

    console.log(`📧 Received reminder request for ${serviceName} (${daysBefore} days before)`);

    // Get subscription details
    let subscription = null;
    if (subscriptionId) {
      subscription = await Subscription.findById(subscriptionId).populate("user");
    }

    // Prepare email data
    const emailData = {
      userName: userName || subscription?.user?.name || "Subscriber",
      subscriptionName: serviceName || subscription?.name,
      renewalDate: subscription?.renewalDate 
        ? dayjs(subscription.renewalDate).format("MMMM D, YYYY") 
        : "Unknown",
      planName: subscription?.frequency || "Monthly",
      price: subscription?.price 
        ? `${subscription.currency || "USD"} ${subscription.price}` 
        : "N/A",
      paymentMethod: subscription?.paymentMethod || "N/A",
    };

    // Find the correct template based on daysBefore
    const templateIndex = {
      7: 0,
      5: 1,
      2: 2,
      1: 3,
    }[daysBefore] || 0;

    const template = emailTemplates[templateIndex];

    // Generate subject and body
    const emailSubject = template.generateSubject(emailData);
    const emailBody = template.generateBody(emailData);

    // Send email
    const info = await transporter.sendMail({
      from: `"Subscription Tracker" <${Email_User}>`,
      to: userEmail || subscription?.user?.email,
      subject: emailSubject,
      html: emailBody,
    });

    console.log(`✅ Email sent successfully: ${info.messageId}`);

    res.status(200).json({
      success: true,
      message: "Reminder email sent successfully",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("❌ Error sending reminder email:", error);
    res.status(500).json({
      success: false,
      error: "Failed to send reminder email",
      details: error.message,
    });
  }
};