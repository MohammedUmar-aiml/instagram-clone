import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import api from "../services/api";
import PostCard from "../components/PostCard";
import CreatePost from "../components/CreatePost";

export default function Home() {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        loadPosts();
    }, []);

    // ==========================
    // Load All Posts
    // ==========================
    const loadPosts = async () => {

        try {

            const res = await api.get("/posts");

            setPosts(res.data.posts);

        } catch (err) {

            console.log(err);

            alert("Failed to load posts");

        }

    };

    // ==========================
    // Create Post
    // ==========================
    const createPost = async (caption, image) => {

        try {

            await api.post("/posts", {
                caption,
                image
            });

            loadPosts();

        } catch (err) {

            console.log(err);

            alert("Failed to create post");

        }

    };

    // ==========================
    // Like Post
    // ==========================
    const likePost = async (id) => {

        try {

            await api.put(`/posts/${id}/like`);

            loadPosts();

        } catch (err) {

            console.log(err);

            alert("Failed to like post");

        }

    };
    const addComment = async (id, text) => {

    try {

        await api.post(`/posts/${id}/comment`, {
            text
        });

        loadPosts();

    } catch (err) {

        console.log(err);

        alert("Failed to add comment");

    }

};

    // ==========================
    // Logout
    // ==========================
    const { logout } = useAuth();

    return (

    <Layout logout={logout}>

                <CreatePost createPost={createPost} />

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "30px"
                    }}
                >
                    Instagram Feed
                </h1>

                {

                    posts.length === 0 ? (

                        <p
                            style={{
                                textAlign: "center",
                                color: "gray"
                            }}
                        >
                            No posts yet.
                        </p>

                    ) : (

                        posts.map((post) => (

                            <PostCard
    key={post._id}
    post={post}
    likePost={likePost}
    addComment={addComment}
/>

                        ))

                    )

                }


    </Layout>

    );

}