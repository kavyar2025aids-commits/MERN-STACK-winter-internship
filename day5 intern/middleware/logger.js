const logger=(req, res, next)=> {
    console.log("LOGGER MIDDLEWARE EXECUTED!");

    console.log("Request Method:", req.method);
    console.log("Request URL:", req.originalurl);

    next();
};

console.log("LOGGER MIDDLEWARE LOADED");

export default logger; 