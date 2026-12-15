import { useEffect } from "react";
import useGenericGet from "@/hooks/useGenericGet";

function Feed() {
  const {
    data,
    loading,
    error,
    getItem,
  } = useGenericGet();

  useEffect(() => {
    getItem("/feed");
  }, []);

  if (loading) {
    return <p>Loading feed...</p>;
  }

  if (error) {
    return <p>Could not load feed.</p>;
  }

  const posts = data?.items ?? [];

  return (
    <section>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.author?.name}</h2>
          <p>{post.description ?? post.content}</p>
        </article>
      ))}
    </section>
  );
}

export default Feed;