import rateLimit from "express-rate-limit";
const aiLimiter=rateLimit({
    limit:5,
    message: {
        message: "Too many AI requests. Please try again after one minute."
    },
    standardHeaders:true,
    legacyHeaders:false
});

export default aiLimiter;