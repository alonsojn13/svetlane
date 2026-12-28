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
import Menu from "@/components/layout/CompleteMenu";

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
    addItem("/friend-requests/" + userId, {});
  }

  // WORDS STYLES:

  return (
    <section>
      <div className="absolute z-20 w-full">
        <Menu invert="invert" opacity="opacity-60"/>
      </div>
      {/* 
      <h1>Post something.</h1>
      */}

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
      <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory">
        {/* We like to send this: */}

        {dataPosts &&
          dataPosts.map((post, index) => {
            // Split content into words
            const words = post.content.split(" ");

            // Find the middle word
            const middle = Math.floor(words.length / 2);

            // Separate both halves
            const firstHalf = words.slice(0, middle).join(" ");
            const secondHalf = words.slice(middle).join(" ");

            return (
              <article
                key={index}
                className="h-full w-full snap-start snap-always text-background relative flex flex-col justify-between overflow-hidden bg-black/40 pt-10 pb-10"
              >
                <div>
                  <video
                    src="/video/video2.mp4"
                    autoPlay
                    muted
                    playsInline
                    className="absolute inset-0 -z-10 w-full h-full object-cover"
                  ></video>
                  {/* 
                  <img
                    src="/posts_img/1.jpg"
                    alt=""
                    className="absolute inset-0 -z-10 w-full h-full object-cover"
                  />
                  */}
                  <section className="flex flex-col justify-center items-center gap-2 text-sm mt-10">
                    <div className="flex items-center gap-2">
                      <span className="backdrop-blur-[50px] p-2 bg-black/20 border border-white/10">
                        Workout
                      </span>
                      <span className="backdrop-blur-[50px] p-2 bg-black/20 border border-white/10">
                        Developer
                      </span>
                      <span className="backdrop-blur-[50px] p-2 bg-black/20 border border-white/10">
                        Design
                      </span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <span className="backdrop-blur-[50px] p-2 bg-black/20 border border-white/10">
                        Jewelry
                      </span>
                      <span className="backdrop-blur-[50px] p-2 bg-black/20 border border-white/10">
                        Archery
                      </span>
                    </div>
                    <section className="flex items-center gap-2 text-white/60">
                      <img
                        src="/icons/moon.svg"
                        alt=""
                        className="invert w-4 h-4 opacity-60"
                      />
                      <span>22:13</span>
                    </section>
                  </section>
                </div>

                <div>
                  <section className="flex flex-col items-center gap-3 text-center">
                    {/* 
                    <img src="/icons/audio.svg" alt="" className="invert h-10 opacity-60"/>
                    */}
                    <div className="flex items-center gap-3">
                      <img src="/icons/france.png" alt="" className="h-7 w-8" />
                      <img src="/icons/uk.png" alt="" className="h-7 w-8" />

                      <img
                        src="/icons/sp-flag.svg"
                        alt=""
                        className="h-7 w-8"
                      />
                    </div>

                    <p className="text-2xl font-bold tracking-tighter text-center">
                      <span className="text-white/70">{firstHalf} </span>
                      <span className="text-white/50">{secondHalf}</span>
                    </p>

                    {/* Depends of the hour of the user if connects, point in green will be on for 1 hour more.*/}
                    <p className="flex gap-1 opacity-90 border-t-1 border-white/30 p-2 px-4">
                      <span className="flex gap-1 items-center">
                        <span className="text-green-500">•</span>{" "}
                        {post.user.name} {post.user.lastname}{" "}
                        <img
                          src="/icons/location.svg"
                          alt=""
                          className="h-3 w-3 invert"
                        />
                      </span>
                      <span>Venezuela</span>
                    </p>

                    {/* 
                    <button
                      className="glass-card"
                      onClick={() => sendFriendRequest(post.user.id)}
                    >
                      <img
                        src="/icons/add-user.svg"
                        alt=""
                        className="h-10 w-10 p-2 invert"
                      />
                    </button>
                    <img
                      src="/icons/deny.svg"
                      alt=""
                      className="glass-card h-10 w-10 p-2 invert"
                    />
                    */}
                  </section>
                  <div className="flex gap-4 p-4">
                    <button
                      className="btn flex flex-1 items-center justify-center bg-white/10 py-1 border border-white/10 backdrop-blur-sm"
                      onClick={() => sendFriendRequest(post.user.id)}
                    >
                      <img
                        src="/icons/deny.svg"
                        alt=""
                        className="h-10 p-2 invert"
                      />
                      
                    </button>

                    <button
                      className="flex flex-1 items-center justify-center bg-white/20 py-1 border border-white/10 backdrop-blur-sm"
                      onClick={() => sendFriendRequest(post.user.id)}
                    >
                      <span className="flex items-center">
                        {" "}
                        <img
                          src="/icons/add-user.svg"
                          alt=""
                          className="h-10 p-2 invert"
                        />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
}

export default Feed;
