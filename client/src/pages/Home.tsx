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
    <div className="m-4">
      <section>
        <p className="font-bold text-3xl">{dayMessage},</p>
        {data && (
          <p className="font-bold text-3xl text-black/60 mb-1">
            {data.name} {data.lastname}{" "}
          </p>
        )}{" "}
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

      <p className="text-center mt-6 text-sm mb-2">730 motivational phrases</p>

      <div className="flex flex-col items-center justify-center mb-10">
        <video
          autoPlay
          muted
          src="/video/greeting.mp4"
          className="w-60"
        ></video>

        {/* Always use "that" word to remember what are we fighting for*/}
        <p className="mt-2 mb-10 border py-4 px-8">
          <Link to="/training">Reach that interview</Link>
        </p>
        <div className="flex flex-col tracking-tighter w-70">
          <div className="flex justify-between items-center w-full mb-4">
            <article className="flex flex-col gap-2">
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold gradient-black-bg">06</span>
                <p className="text-black/70 text-sm">
                  Situations <br /> Dominated
                </p>
              </div>
            </article>
            <span className="self-stretch border-black/40 border-l"></span>
            <article className="flex flex-col gap-2">
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold gradient-black-bg">23</span>
                <p className="text-black/70 text-sm">
                  Concepts <br /> Dominated
                </p>
              </div>
            </article>
          </div>
          <p className="flex justify-center items-center gap-2 border-t text-center text-md py-2 bg-black/90 ">
            <img src="/icons/uk.png" alt="" className="h-5 w-5" />

            <span className="gradient">English C2</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
