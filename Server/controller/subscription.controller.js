import { Subscription } from "../models/subscription.model.js";
import { scheduleRemindersForSubscription } from "./workflows.controller.js";

export const createSubscription = async (req, res, next) => {
  try {
    const newSubscription = await Subscription.create({
      ...req.body,
      user: req.user.id,
    });

    // ✅ Schedule reminders for the new subscription
    let workflowRunId = null;
    try {
      const workflowResult = await scheduleRemindersForSubscription(newSubscription._id);
      workflowRunId = workflowResult.runId;
      console.log(`✅ Reminders scheduled:`, workflowResult);
    } catch (workflowError) {
      console.error("❌ Failed to schedule reminders:", workflowError);
    }

    res.status(201).json({ 
      success: true, 
      data: newSubscription,
      workflowRunId // ✅ Include in response
    });
  } catch (e) {
    next(e);
  }
};

// Keep all your other functions (getUserSubscription, getAllSubscriptions, etc.) as they are
export const getUserSubscription = async (req, res, next) => {
    try {
        if (req.user.id !== req.params.id) {
            res.status(401);
            throw new Error("You are not the owner of this account");
        }

        const subscriptions = await Subscription.find({ user: req.params.id });

        res.status(200).json({
            success: true,
            data: subscriptions,
        });
        
    } catch (e) {
        next(e);
    }
};

export const getAllSubscriptions = async (req, res, next) => {
    try {
        const subscriptions = await Subscription.find({ user: req.user.id });

        res.status(200).json({
            success: true,
            data: subscriptions
        });
    } catch (error) {
        next(error);
    }
};

export const getSubscriptionById = async (req, res, next) => {
    try {
        const subscription = await Subscription.findById(req.params.id);

        if (!subscription) {
            return res.status(404).json({
                success: false,
                error: "Subscription not found"
            });
        }

        if (subscription.user.toString() !== req.user.id) {
            return res.status(401).json({
                success: false,
                error: "You are not authorized to view this subscription"
            });
        }

        res.status(200).json({
            success: true,
            data: subscription
        });
    } catch (error) {
        next(error);
    }
};