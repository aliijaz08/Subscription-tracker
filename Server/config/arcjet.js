import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/node";
import e from "express";

const aj = arcjet({
    key: process.env.ARCJET_KEY,
    rules: [
        shield({ mode: "LIVE" }),
        tokenBucket({
            mode: "LIVE",
            refillRate: 1,
            interval: 10,
            capacity: 3,
            // 👇 Use the string literal 'IP' instead of the constant CLIENT_IP
            session: 'IP', 
        }),
        detectBot({
            mode: "LIVE",
            allow: ["CATEGORY:SEARCH_ENGINE", "AGENT:POSTMAN"],
        }),
    ],
});

export default aj;