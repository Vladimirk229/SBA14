const express = require("express");
const passport = require("passport");
const { generateToken } = require("../utils/auth");

const router = express.Router();

router.get("/auth/github",
    passport.authenticate("github", { scope: ["user:email"] })
);

router.get("/auth/github/callback",
    passport.authenticate("github", { failureRedirect: "/login", session: false }),
    (req, res) => {
        const token = generateToken(req.user);
        res.json({ token, user: req.user });
    }
);

module.exports = router;
