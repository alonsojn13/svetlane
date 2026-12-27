import useGenericGet from "@/hooks/useGenericGet";
import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { Link } from "react-router-dom";

function Home() {
  const { data, error, loading, getItem } = useGenericGet();

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  const id = decoded?.sub;

  useEffect(() => {
    if (id) {
      getItem("/users/" + id);
    }
  }, []);

  const hour = new Date().getHours();
  const minutes = new Date().getMinutes();

  const hourFormatted = hour < 10 ? 0 + "" + hour : hour;
  const minutesFormatted = minutes < 10 ? 0 + "" + minutes : minutes;

  let dayMessage = "";
  if (hour >= 6 && hour <= 11) {
    dayMessage = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    dayMessage = "Good Afternoon";
  } else if (hour >= 17 && hour <= 23) {
    dayMessage = "Good Evening";
  } else {
    dayMessage = "Good Night";
  }

  return (
    <div className="">
      <section className="box-outside-lines tracking-tighter ">
        <p className="font-bold text-3xl text-black/80">{dayMessage},</p>
        {data && (
          <p className="font-bold text-3xl text-black/40">
            {data.name} {data.lastname}{" "}
          </p>
        )}
        <p className="flex gap-2 border w-fit text-sm">
          <span className="self-center pl-2">
            {hourFormatted}:{minutesFormatted}
          </span>
          <span className="bg-black/80 flex ">
            <img
              src="/icons/snowy.svg"
              alt=""
              className="h-8 w-8 self-center p-2"
            />
          </span>{" "}
        </p>
      </section>

      <p className="text-center text-sm mb-1">Every day is a new opportunity</p>

      <div className="flex flex-col items-center w-70 mx-auto mb-10">
        <div className="relative">
          <video autoPlay muted src="/video/greeting.mp4"></video>

          {/* Always use "that" word to remember what are we fighting for*/}
          <p className="absolute bottom-2 left-2 right-2 backdrop-blur-sm py-4 text-center border text-white bg-black/50 ">
          <span className="flex gap-1"><img src="/icons/uk.png" alt="" className="h-6 w-6" /> English</span>
          <span>C1 Level</span>
          </p>
        </div>
    
      </div>

      <div className="flex justify-center items-center gap-8 mb-4">
        <article>
          <div className="flex flex-col items-center text-center gap-1">
            <span className="text-7xl font-bold gradient-animated">16</span>
            <p className="gradient-animated text-sm">
              Situations <br /> Dominated
            </p>
          </div>
        </article>

        <span className="self-stretch border-black/60 border-l"></span>
        <article>
          <div className="flex flex-col items-center text-center gap-1">
            <span className="text-7xl font-bold gradient-animated">23</span>
            <p className="gradient-animated text-sm">
              Grammar <br /> Concepts
            </p>
          </div>
        </article>
      </div>

      <p className="text-center text-sm mx-10">In terms of situations dominated, gramatical concepts learned and more important: by your monthly reviews. You're a 20% capabable in English C2 Level.</p>
    </div>
  );
}

export default Home;
