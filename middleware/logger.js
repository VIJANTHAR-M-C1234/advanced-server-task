function logger(req, res, next) {
    console.log("Custom Logger:", req.method, req.url, new Date().toISOString());
    next();
}

module.exports = logger;
