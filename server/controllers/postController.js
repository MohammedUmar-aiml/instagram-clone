const Post = require("../models/Post");

// ==========================
// Create Post
// ==========================
const createPost = async (req, res) => {
    try {
        const { caption, image } = req.body;

        const post = await Post.create({
            user: req.user.id,
            caption,
            image
        });

        res.status(201).json({
            success: true,
            message: "Post created successfully",
            post
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Get Feed
// ==========================
const getFeed = async (req, res) => {
    try {

        const posts = await Post.find()
    .populate("user", "username profilePic")
    .populate("comments.user", "username profilePic")
    .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: posts.length,
            posts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Like / Unlike
// ==========================
const likePost = async (req, res) => {
    try {

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }

        const userId = req.user.id;

        if (post.likes.includes(userId)) {
            post.likes.pull(userId);
        } else {
            post.likes.push(userId);
        }

        await post.save();

        res.json({
            success: true,
            likes: post.likes.length
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Add Comment
// ==========================
const addComment = async (req, res) => {
    try {

        const { text } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }

        post.comments.push({
            user: req.user.id,
            text
        });

        await post.save();

        res.status(200).json({
            success: true,
            message: "Comment added",
            comments: post.comments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPost,
    getFeed,
    likePost,
    addComment
};