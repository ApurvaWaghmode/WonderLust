module.exports.isLoggedIn = (message = "You must be logged in!") => {

    return (req, res, next) => {

        if (req.isAuthenticated()) {
            return next();
        }

        // Save the URL the user originally wanted to visit
        req.session.redirectUrl = req.originalUrl;

        req.flash("error", message);
        return res.redirect("/login");

    };

};


// Save redirect URL before Passport authentication
module.exports.saveRedirectUrl = (req, res, next) => {

    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }

    next();
};