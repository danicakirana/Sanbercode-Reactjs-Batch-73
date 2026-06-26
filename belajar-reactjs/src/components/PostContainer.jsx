import { useState } from "react";
import posts from "../data/post";
import "./PostContainer.css";

function PostContainer() {
  const [keyword, setKeyword] = useState("");
  const [filteredPosts, setFilteredPosts] = useState(posts);

  // handle submit search
  const handleSubmit = (e) => {
    e.preventDefault();

    const result = posts.filter((post) =>
      post.title.toLowerCase().includes(keyword.toLowerCase())
    );

    setFilteredPosts(result);
  };

  return (
    <div className="container">
        <div className="header">
        <h2>Data Postingan</h2>

        <form onSubmit={handleSubmit} className="search-form">
        <input
            type="text"
            placeholder="Searching User....."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
        </form>
        </div>

      {/* LOOPING DATA */}
      {filteredPosts.map((post) => (
        <div key={post.id} className="card">
          <img src={post.image} alt={post.title} className="img" />
          <h2>{post.title}</h2>
          {/* KONDISI PUBLISH */}
          <p
            style={{
              color: post.publish ? "blue" : "red",
              fontWeight: "bold",
            }}
          >
            {post.publish ? "Publish" : "Belum Publish"}
          </p>
          <p>{post.content}</p>


        </div>
      ))}
    </div>
  );
}

export default PostContainer;