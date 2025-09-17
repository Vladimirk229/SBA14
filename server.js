const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const passport = require("passport");

dotenv.config();
require("./config/passport");

const app = express();
app.use(express.json());
app.use(passport.initialize());

mongoose
    .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("MongoDB connected"))
    .catch((error) => console.error("MongoDB connection error:", error));

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/users", require("./routes/githubRoutes"));
app.use("/api/bookmarks", require("./routes/bookmarkRoutes"));

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Local Register: http://localhost:${PORT}/api/users/register`);
    console.log(`Local Login: http://localhost:${PORT}/api/users/login`);
    console.log(`GitHub Login: http://localhost:${PORT}/api/users/auth/github`);
    console.log(`Bookmarks: http://localhost:${PORT}/api/bookmarks`);
});
