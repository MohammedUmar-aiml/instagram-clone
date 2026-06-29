import { useState } from "react";
import "../styles/CreatePost.css";

export default function CreatePost({ createPost }) {

    const [image, setImage] = useState("");
    const [caption, setCaption] = useState("");

    const handleSubmit = () => {

        if (!image.trim()) {

            alert("Please enter an Image URL");

            return;

        }

        createPost(caption, image);

        setImage("");

        setCaption("");

    };

    return (

        <div className="create-post">

            <h2 className="create-title">

                Create New Post

            </h2>

            <input

                className="create-input"

                placeholder="Image URL"

                value={image}

                onChange={(e)=>setImage(e.target.value)}

            />

            <input

                className="create-input"

                placeholder="Caption"

                value={caption}

                onChange={(e)=>setCaption(e.target.value)}

            />

            <button

                className="create-btn"

                onClick={handleSubmit}

            >

                Create Post 🚀

            </button>

        </div>

    );

}