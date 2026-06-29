import { useState } from "react";
import "../styles/PostCard.css";
import "../styles/PostCard.css";

export default function PostCard({ post, likePost, addComment }) {
    const [comment, setComment] = useState("");
    const formatDate = (date) => {

    return new Date(date).toLocaleString();

};

    return (

        <div className="post-card">

            {/* Header */}

            <div className="post-header">

                <div className="avatar">
                    {post.user.username.charAt(0).toUpperCase()}
                </div>

                <b>{post.user.username}</b>

            </div>

            {/* Image */}

            <img
                className="post-image"
                src={post.image}
                alt="Post"
            />

            {/* Body */}

            <div className="post-body">

                <div className="post-actions">

    <span
        className="action-icon"
        onClick={()=>likePost(post._id)}
    >
        ❤️
    </span>

    <span className="action-icon">
        💬
    </span>

    <span className="action-icon">
        📤
    </span>

</div>

<div className="likes">

    {post.likes.length} likes

</div>

                <p className="post-caption">

<b>{post.user.username}</b>

{" "}

{post.caption}

</p>

                <hr />

                <div className="comments">

                {
                    post.comments.length === 0 ? (

                        <p style={{ color: "gray" }}>
                            No comments yet.
                        </p>

                    ) : (

                        post.comments.map((comment) => (

                            <p key={comment._id}>
                                💬 {comment.text}
                            </p>

                        ))

                    )
                }
                </div>
                <p
    style={{
        color:"#888",
        fontSize:"12px",
        marginTop:"15px"
    }}
>
    <div className="comment-box">

    <input
        className="comment-input"
        placeholder="Add a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
    />

    <button
        className="comment-btn"
        onClick={() => {

            if (!comment.trim()) return;

            addComment(post._id, comment);

            setComment("");

        }}
    >
        Post
    </button>

</div>

    {formatDate(post.createdAt)}

</p>

            </div>

        </div>

    );

}