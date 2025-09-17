const express = require("express");
const Bookmark = require("../models/Bookmark");
const { authMiddleware } = require("../utils/auth");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, url } = req.body;
        const bookmark = new Bookmark({
            title,
            url,
            user: req.user.id
        });
        await bookmark.save();
        res.status(201).json(bookmark);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

//================================================================================

router.get("/", authMiddleware, async (req, res) => {
    try {
        const bookmarks = await Bookmark.find({ user: req.user.id });
        res.json(bookmarks);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

//================================================================================

router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const bookmark = await Bookmark.findById(req.params.id);
        if (!bookmark) {
            return res.status(404).json({ message: "Bookmark not found" });
        }
        if (bookmark.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }
        res.json(bookmark);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

//================================================================================

router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const bookmark = await Bookmark.findById(req.params.id);
        if (!bookmark) {
            return res.status(404).json({ message: "Bookmark not found" });
        }
        if (bookmark.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        bookmark.title = req.body.title || bookmark.title;
        bookmark.url = req.body.url || bookmark.url;
        await bookmark.save();

        res.json(bookmark);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

//================================================================================

router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const bookmark = await Bookmark.findById(req.params.id);
        if (!bookmark) {
            return res.status(404).json({ message: "Bookmark not found" });
        }
        if (bookmark.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        await bookmark.deleteOne();
        res.json({ message: "Bookmark deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
