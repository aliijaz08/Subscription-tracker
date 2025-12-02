import aj from "../config/arcjet.js";

// In your arcjetMiddleware.js file
const arcjetMiddleware = async (req, res, next) => {
    try {
        const decision = await aj.protect(req);

        if(decision.isDenied()) {
            // 👇 ADD THIS DEBUGGING LINE
            console.log("REQUEST DENIED. Reason Object:", decision.reason); 

            if (decision.reason.isRateLimit()) {
                console.log("Denial is a Rate Limit."); // Confirm this fires
                return res.status(429).json({error: "Rate limit exceeded"});
            }

            if(decision.reason.isBot()) return res.status(403).json({error: "Access denied - bot detected"});
        
            return res.status(403).json({error: "Access denied"});
        }

        next();
    } catch (error) {
        console.log(`Arcjet Middleware Error ${error}`);
        next(error);
    }
}


export default arcjetMiddleware;