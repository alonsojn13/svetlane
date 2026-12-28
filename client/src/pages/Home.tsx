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

      {/* 730 phrases */}
      <p className="text-center text-sm mb-2 pb-2 px-6 w-fit mx-auto">
        Every day is a new opportunity
      </p>

      <div className="flex flex-col items-center w-70 mx-auto mb-10">
        <div className="relative">
          <video autoPlay muted playsInline src="/video/greeting.mp4"></video>

          {/* Always use "that" word to remember what are we fighting for*/}
          <p className="absolute bottom-0 left-0 right-0 bg-black/70  border text-white flex flex-col items-center text-sm ">
            <span className="flex gap-2 py-3">
              <img src="/icons/uk.png" alt="" className="h-5 w-5" /> English -
              C2 Level
            </span>
          </p>
        </div>
      </div>

      <div className="flex justify-center items-center flex-col gap-4">
        <section className="flex justify-center items-center gap-8 mb-4">
          <article>
            <div className="flex">
              <span className="text-[20px] font-light pr-1 pt-5">#.</span>
              <section className="flex flex-col items-center text-center gap-1">
                <span className="text-7xl font-bold gradient-animated flex">
                  16
                </span>
                <p className=" text-sm">
                  Real-Life <br /> Situations <br /> Dominated 
                </p>
              </section>
            </div>
          </article>

          <span className="self-stretch border-black/40 border-l"></span>
          <article>
            <div className="flex">
              <span className="text-[20px] font-light pr-1 pt-5 ">#.</span>
              <section className="flex flex-col items-center text-center gap-1">
                <span className="text-7xl font-bold gradient-animated flex ">
                  23
                </span>
                <p className=" text-sm">
                  Grammar <br /> Concepts <br /> Dominated
                </p>
              </section>
            </div>
          </article>
        </section>

        <p className="text-center text-md mx-10 max-w-90 font-bold tracking-tight leading-7 ">
          In terms of situations dominated, gramatical concepts learned and more
          important by your{" "}
          <span className="text-black-700">weekly and monthly reviews. </span> 
          <span className="opacity-50">
            You're 23% capable in English C2 Level
          </span>{" "}
          by writing, listening, speaking, comprehending and reading.
          <span className="ml-2 flex border-b w-fit inline">
          <img src="/icons/arrow-right.svg" alt="" className="h-3 w-3 inline mr-1" />
            see here the calculation. 
          </span> <br /><br />
          <span className="font-light pl-1">In concordance with our terms to be able to make our certified tests, you can test yourself now in a <span className=" flex border-b w-fit inline">
          <img src="/icons/arrow-right.svg" alt="" className="h-3 w-3 inline mr-1" />
            SVT-C2
          </span> English exam.
                
          </span>
        </p>{" "}{" "}
      </div>
    </div>
  );
}

export default Home;
