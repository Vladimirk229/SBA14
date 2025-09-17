const passport = require("passport");
const GitHubStrategy = require("passport-github2").Strategy;
const User = require("../models/User");

passport.use(new GitHubStrategy(
    {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL
    },
    async (profile, done) => {
        try {
            let user = await User.findOne({ githubId: profile.id });

            if (!user) {
                user = new User({
                    githubId: profile.id,
                    username: profile.username,
                    email: profile.emails?.[0]?.value || undefined
                });
                await user.save();
            }

            return done(null, user);
        } catch (error) {
            return done(error, null);
        }
    }
));

module.exports = passport;
