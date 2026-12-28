import { useEffect } from "react";
import Menu from "./CompleteMenu";
import { jwtDecode } from "jwt-decode";
import useGenericGet from "@/hooks/useGenericGet";
import { Link } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

function SiteHeader() {
  const { data, error, loading, getItem } = useGenericGet();

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  const id = decoded?.sub;

  useEffect(() => {
    if (id) {
      getItem("/users/" + id);
    }
  }, []);

  return (
    <header className="w-full fixed bottom-0 z-20  text-white ">
      <div className="relative w-full flex items-center justify-between p-3 px-6 before:absolute before:inset-0 before:-z-10 before:bg-black/80 before:backdrop-blur-[5px]">

      <section>
        <Link to={"/review"} className="flex flex-col items-center gap-1">
          <img src="/icons/review.svg" alt="" className="h-5 w-5 invert" />
          <span className="text-sm text-primary-foreground">Review</span>
        </Link>
      </section>


      <section>
        <Link to={"/progress"} className="flex flex-col items-center gap-1">
          <img src="/icons/progress.svg" alt="" className="h-6 w-6 invert" />
          <span className="text-sm text-primary-foreground">Progress</span>
        </Link>
      </section>

      <section>
        <Link to={"/continue"} className="flex flex-col items-center gap-1">
          <img src="/icons/star.svg" alt="" className="h-5 w-5 invert" />
          <span className="text-sm text-primary-foreground">Continue</span>
        </Link>
      </section>

      <section>
        <Link to={"/contacts"} className="flex flex-col items-center gap-1">
          <img src="/icons/people.svg" alt="" className="h-5 w-5 invert" />
          <span className="text-sm text-primary-foreground">Friends</span>
        </Link>
      </section>

      {/* 
      <div className="flex items-center gap-2">
        <img src="/icons/uk.png" alt="" className="h-8 w-10" />
        <div className="flex flex-col text-sm">
          <span>English</span>
          <span>C1 Level</span>
        </div>
      </div>
          */}

      <div className="flex flex-col items-center">
        <ProfileMenu />
      </div>

      </div>
    </header>  );
}

export default SiteHeader;
