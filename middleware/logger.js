const logger = (req, res, next) => {
    const tarih = new Date().toLocaleString();

    console.log(
        `[${tarih}] ${req.method} ${req.url}`
    );

    next();
};

module.exports = logger;