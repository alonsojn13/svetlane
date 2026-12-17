import { useEffect } from "react";
import useGenericGet from "@/hooks/useGenericGet";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { jwtDecode } from "jwt-decode";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import useGenericPost from "@/hooks/useGenericPost";

const token = localStorage.getItem("token");
const decoded = token ? jwtDecode(token) : null;

const id = decoded?.sub;

// work with dates.
const date = new Date("2026-12-17T16:10:06Z");


function Feed() {
  const { data: dataPosts, loading, error, getItem } = useGenericGet();

  const {
    data: dataPost,
    loading: loadingPost,
    error: errorPost,
    addItem,
  } = useGenericPost();

  useEffect(() => {
    getItem("/posts");
  }, []);

  const postSchema = z.object({
    title: z.string(),
    content: z.string(),
  });

  const postForm = useForm({ resolver: zodResolver(postSchema) });

  const {
    register: postField,
    handleSubmit: handlePostSubmit,
    formState: { errors: postErrors },
  } = postForm;

  const sendPost = () => {
    const formData = postForm.getValues();

    console.log(formData);

    addItem("/posts", formData);
  };

  /* 
  if (loading) {
    return <p>Loading feed...</p>;
  }
  */
  /* 
if (error) {
  return <p>Could not load feed.</p>;
}
*/

  function sendFriendRequest(userId) {
    addItem("/friend-requests/" + userId,{});
  }

  return (
    <section>
      <h1>Post something.</h1>
      {/* 
      <form onSubmit={handlePostSubmit(sendPost)} className="mb-3 z-55">
        <Card>
          <CardHeader>
            <CardTitle>I was waiting you.</CardTitle>
            <CardDescription>
              Let's continue with this aventure.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label>Title</Label>
                <Input
                  type="text"
                  placeholder="jane@example.com"
                  {...postField("title")}
                />
                {postErrors.title && <p>Mensaje de error</p>}
              </div>

              <div className="grid gap-2">
                <div className="flex justify-between items-center">
                  <Label>Content</Label>
                </div>
                <Input
                  type="text"
                  placeholder="Once i was walking in the city when I..."
                  {...postField("content")}
                />
                {postErrors.content && <p>Mensaje de error</p>}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" size="lg" className={"w-full"}>
              Post
            </Button>
          </CardFooter>
        </Card>
      </form>
*/}
      {dataPosts &&
        dataPosts.map((post, index) => (
          <article key={index}>
            <img src={post.user.avatarUrl} alt="" className="h-10" />
            {post.user.name} {post.user.lastname}
            <h1>{post.title}</h1>
            <h1>{post.content}</h1>
            <button onClick={() => sendFriendRequest(post.user.id)}>
              friend request
            </button>
          </article>
        ))}
    </section>
  );
}

export default Feed;
