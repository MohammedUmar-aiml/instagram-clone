const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
    createPost,
    getFeed,
    likePost,
    addComment
} = require("../controllers/postController");
console.log("protect =", protect);
console.log("addComment =", addComment);

router.post("/", protect, createPost);

router.get("/", getFeed);

router.put("/:id/like", protect, likePost);

router.post("/:id/comment", protect, addComment);

module.exports = router;