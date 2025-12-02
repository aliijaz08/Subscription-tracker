import dayjs from "dayjs";
import { Client } from "@upstash/workflow"; 
import { Subscription } from "../models/subscription.model.js";
import { QSTASH_TOKEN, SERVER_URL } from "../config/env.js";

// Initialize client
export const workflowClient = new Client({ 
  token: QSTASH_TOKEN,
});

const REMINDER = [7, 5, 2, 1];

// Export helper function - THIS MUST BE EXPORTED
export const scheduleRemindersForSubscription = async (subscriptionId) => {
    try {
        const result = await scheduleSubscriptionReminders(subscriptionId);
        return { 
            success: true, 
            runId: result?.workflowRunId,
            scheduledCount: result?.scheduledCount 
        };
    } catch (error) {
        console.error("Error scheduling reminders:", error);
        throw error;
    }
};

// Controller function
export const triggerSubscriptionReminder = async (req, res) => {
    try {
        const { subscriptionId } = req.body;
        
        if (!subscriptionId) {
            return res.status(400).json({ error: "subscriptionId is required" });
        }

        const result = await scheduleSubscriptionReminders(subscriptionId);
        
        res.status(200).json({ 
            message: "Workflow triggered successfully", 
            subscriptionId,
            workflowRunId: result.workflowRunId,
            scheduledCount: result.scheduledCount
        });
    } catch (error) {
        console.error("Error triggering workflow:", error);
        res.status(500).json({ error: "Failed to trigger workflow", details: error.message });
    }
};

// Workflow logic
async function scheduleSubscriptionReminders(subscriptionId) {
    console.log(`🔍 === DEBUG START ===`);
    console.log(`🔍 Looking for subscription with ID: ${subscriptionId}`);
    console.log(`🔍 ID type: ${typeof subscriptionId}`);
    console.log(`🔍 ID constructor: ${subscriptionId?.constructor?.name}`);
    
    const subscription = await Subscription.findById(subscriptionId).populate("user", "email name");
    
    console.log(`🔍 Subscription found:`, subscription ? 'YES' : 'NO');
    
    if (subscription) {
        console.log(`🔍 Subscription details:`);
        console.log(`   - ID: ${subscription._id}`);
        console.log(`   - Name: ${subscription.name}`);
        console.log(`   - Status: ${subscription.status}`);
        console.log(`   - Renewal Date: ${subscription.renewalDate}`);
        console.log(`   - User exists: ${!!subscription.user}`);
        if (subscription.user) {
            console.log(`   - User email: ${subscription.user.email}`);
            console.log(`   - User name: ${subscription.user.name}`);
        }
    } else {
        console.log(`❌ No subscription found in database`);
        console.log(`   Trying to query directly...`);
        
        // Try direct query to see what's in the database
        const directQuery = await Subscription.findOne({ _id: subscriptionId });
        console.log(`   Direct query result:`, directQuery ? 'FOUND' : 'NOT FOUND');
        
        if (directQuery) {
            console.log(`   Found with direct query:`, {
                id: directQuery._id,
                name: directQuery.name,
                status: directQuery.status
            });
        }
    }
    
    if (!subscription || subscription.status !== "active") {
        console.log(`❌ Subscription ${subscriptionId} not found or inactive`);
        console.log(`   - Found: ${!!subscription}`);
        console.log(`   - Status: ${subscription?.status}`);
        console.log(`🔍 === DEBUG END ===`);
        return { workflowRunId: null, scheduledCount: 0 };
    }
    
    const renewalDate = dayjs(subscription.renewalDate);
    const today = dayjs();
    
    console.log(`📅 Renewal Date: ${renewalDate.format('YYYY-MM-DD')}`);
    console.log(`📅 Today: ${today.format('YYYY-MM-DD')}`);
    
    if (renewalDate.isBefore(today)) {
        console.log(`❌ Renewal date has passed for subscription ${subscriptionId}`);
        return { workflowRunId: null, scheduledCount: 0 };
    }
    
    const scheduledReminders = [];
    
    for (const daysBefore of REMINDER) {
        const reminderDate = renewalDate.subtract(daysBefore, "day");

        if (reminderDate.isAfter(today)) {
            const delay = reminderDate.diff(today, "second");

            console.log(`⏰ Scheduling ${daysBefore}-day reminder (delay: ${delay}s)`);

            try {
                const response = await fetch(
                    `${process.env.QSTASH_URL || 'https://qstash.upstash.io'}/v2/publish/${encodeURIComponent(SERVER_URL + '/api/notifications/send')}`, 
                    {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${QSTASH_TOKEN}`,
                            'Content-Type': 'application/json',
                            'Upstash-Delay': `${delay}s`
                        },
                        body: JSON.stringify({
                            subscriptionId,
                            daysBefore,
                            userEmail: subscription.user.email,
                            userName: subscription.user.name,
                            serviceName: subscription.name
                        })
                    }
                );
                
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error(`❌ QStash error (${response.status}):`, errorText);
                } else {
                    const result = await response.json();
                    console.log(`✅ QStash scheduled successfully:`, result);
                    scheduledReminders.push(result);
                }
            } catch (error) {
                console.error(`❌ Failed to schedule ${daysBefore}-day reminder:`, error.message);
            }
        }
    }
    
    console.log(`📨 Total reminders scheduled: ${scheduledReminders.length}`);
    
    return { 
        workflowRunId: scheduledReminders[0]?.messageId || `wfr_${subscriptionId}_${Date.now()}`,
        scheduledCount: scheduledReminders.length
    };
}

// Default export
export default { triggerSubscriptionReminder, workflowClient };