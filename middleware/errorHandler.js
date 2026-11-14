const errorHandler = (err, req, res, next) => {

    // always log the actual error in the terminal
    console.error("=====================================");
    console.error("APPLICATION ERROR");
    console.error("Message:", err.message);
    console.error("Stack:", err.stack);
    console.error("URL:", req.originalUrl);
    console.error("Method:", req.method);
    console.error("=====================================");

    // if headers have already been sent,
    // let express handle the error
    if (res.headersSent) {
        return next(err);
    }

    // get status code safely
    const statusCode = 
        Number.isInteger(err.statusCode)
        ? err.statusCode
        : Number.isInteger(err.status)
            ? err.status
            : 500;

    //production should not expose internal error details
    const isProduction = process.env.NODE_ENV === "production";
    const message = statusCode >= 500 && isProduction
        ?"Something went wrong. Please try again later."
        : (
            err.message ||
            "Something went wrong. Please try again."
        );

    // for browser/page requets
    if (req.accepts("html")) {
        return res.status(statusCode).render("error", {
            title:
                statusCode === 403
                    ? "Access Denied"
                    : statusCode === 404
                        ? "Page not found"
                        : "Server Error",
            message: message
        });
    }

    // for API/JSON requests
    if (req.accepts("json")) {
        return res.status(statusCode).json({
            success: false,
            message: message
        });
    }
    // final requests
    return res.status(statusCode).send(message);
}

// handle 404 routes
const notFoundHandler = (req, res, next) => {
    const error = new Error(
        `Page not found: ${req.method} ${req.originalUrl}`
    );
    error.statusCode = 404;
    next(error);
};

module.exports = {
    errorHandler,
    notFoundHandler
};
    
    
