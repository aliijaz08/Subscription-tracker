import dayjs from "dayjs";

// =============================================
//  GENERIC HTML EMAIL TEMPLATE
// =============================================
 const generateEmailTemplate = ({
  userName,
  subscriptionName,
  renewalDate,
  planName,
  price,
  paymentMethod,
  daysBefore,
}) => {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2>Hello ${userName},</h2>
      
      <p>This is a friendly reminder that your subscription:</p>

      <h3 style="color: #4f46e5;">${subscriptionName}</h3>

      <p><strong>Renews on:</strong> ${renewalDate}</p>
      <p><strong>Plan:</strong> ${planName}</p>
      <p><strong>Price:</strong> ${price}</p>
      <p><strong>Payment Method:</strong> ${paymentMethod}</p>

      <hr style="margin: 20px 0;">

      <p>Your subscription will renew in <strong>${daysBefore} days</strong>.</p>

      <p>If you wish to update or cancel your subscription, please visit your dashboard.</p>

      <br>
      <p style="font-size: 14px; color: #777;">This is an automated email. Do not reply.</p>
    </div>
  `;
};

// =============================================
//  ALL EMAIL TEMPLATES
// =============================================
export const emailTemplates = [
  {
    label: "7 days before reminder",

    generateSubject: (data) =>
      `📅 Reminder: Your ${data.subscriptionName} Subscription Renews in 7 Days!`,

    generateBody: (data) =>
      generateEmailTemplate({
        ...data,
        daysBefore: 7,
      }),
  },

  {
    label: "5 days before reminder",

    generateSubject: (data) =>
      `⌛ ${data.subscriptionName} Renews in 5 Days — Stay Subscribed!`,

    generateBody: (data) =>
      generateEmailTemplate({
        ...data,
        daysBefore: 5,
      }),
  },

  {
    label: "2 days before reminder",

    generateSubject: (data) =>
      `⚠️ Only 2 Days Left Before Your ${data.subscriptionName} Subscription Renews`,

    generateBody: (data) =>
      generateEmailTemplate({
        ...data,
        daysBefore: 2,
      }),
  },

  {
    label: "1 day before reminder",

    generateSubject: (data) =>
      `🚨 Last Day! Your ${data.subscriptionName} Subscription Renews Tomorrow`,

    generateBody: (data) =>
      generateEmailTemplate({
        ...data,
        daysBefore: 1,
      }),
  },
];
export default emailTemplates;