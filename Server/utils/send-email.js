import dayjs from "dayjs";
import transporter, { accountEmail } from "../config/nodemailer.js";
import emailTemplates from "./email.templates.js";

const sendEmail = async (to, subscription, type) => {
    if (!to || !type) throw new Error("Missing required parameters");

    const template = emailTemplates.find((t) => t.label === type);
    if (!template) throw new Error("Invalid email type");

    const mailInfo = {
        userName: subscription.user.name,
        subscriptionName: subscription.name,
        renewalDate: dayjs(subscription.renewalDate).format("DD MMM YYYY"),
        planName: subscription.name,
        price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
        PaymentMethod: subscription.paymentMethod,
    };

    const message = template.generateBody(mailInfo);
    const subject = template.generateSubject(mailInfo);

    const mailOptions = {
        from: accountEmail,
        to,
        subject,
        html: message,
    };

    return transporter.sendMail(mailOptions);
};

export default sendEmail;
