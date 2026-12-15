import { useState } from "react";
import useGenericPost from "@/hooks/useGenericPost";

function CreatePost() {
  const [content, setContent] = useState("");

  const {
    loading,
    error,
    addItem,
  } = useGenericPost();

  const submitPost = async (event) => {
    event.preventDefault();

    await addItem("/posts", {
      content,
    });

    setContent("");
  };

  return (
    <form onSubmit={submitPost}>
      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create post"}
      </button>

      {error && <p>Could not create post.</p>}
    </form>
  );
}

export default CreatePost;