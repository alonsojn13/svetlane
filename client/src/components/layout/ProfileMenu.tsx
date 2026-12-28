import { Link } from "react-router-dom";
import hamMenu from "../../../public/icons/ham-menu.svg";
import arrowDown from "../../../public/icons/arrow-down.svg";
import home from "../../../public/icons/home.svg";
import logout from "../../../public/icons/logout.svg";
import config from "../../../public/icons/config.svg";
import useGenericGet from "@/hooks/useGenericGet";
import { jwtDecode } from "jwt-decode";
import { useEffect } from "react";

function handleLogout() {}

function ProfileMenu() {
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
    <details className="w-full z-20">
      <summary className="list-none flex flex-col items-center gap-1 z-20">
        {data && (
          <img src={data.avatarUrl} alt="" className="h-11 w-9 object-cover" />
        )}
      </summary>

      <ul
        className="fixed inset-x-0 top-0 bottom-18 overflow-y-auto backdrop-blur-md bg-black/80  text-xl 
        flex flex-col justify-end items-end gap-8 p-8 tracking-tighter font-light "
      >
        <section className="flex justify-between items-center gap-4 w-full">
          <img
            onClick={() => handleLogout()}
            src={logout}
            alt=""
            className="h-5"
          />
          <ul className="flex gap-4">
            <li>
              <Link
                to="/available-languages"
                className="flex items-center gap-2 bg-white/10 py-2 px-4 text-sm"
              >
                <span>Currently learning</span>
                <img src="/icons/sp-flag.svg" alt="" className="h-4" />
              </Link>
            </li>
          </ul>
        </section>

        <li>
          <Link to="/feed">Meet People</Link>
        </li>
        <details>
          <summary className="flex gap-4 justify-end items-center">
            <img src={arrowDown} alt="" className="h-2" />
            Progress
          </summary>
          <ul className="flex flex-col items-end space-y-4 mt-6 text-secondary-foreground">
            <li>
              <Link to="/real-life-situations">Real-Life Situations</Link>
            </li>
            <li>
              <Link to="/words">Active Words</Link>
            </li>
            <li>
              <Link to="/grammar">Grammar</Link>
            </li>
          </ul>
        </details>
        <li>
          <Link to="/mailbox">Inbox</Link>
        </li>

        {/* MAKE IN BOXES WITH IMGS IN BACKGROUND */}
        <section className="flex items-center gap-5">
          <li className="border py-1 px-4 text-sm flex items-center gap-2">
            <img
              src="/icons/arrow-right.svg"
              alt=""
              className="h-2 w-2 invert"
            />
            <Link to="/plans" className="gradient-animated-foreground">
              Plans: Unlock all the posibilities
            </Link>
          </li>

          <li className="">
            <Link to="/home">
              {" "}
              <img src="/icons/config.svg" alt="" className="h-6 invert" />
            </Link>
          </li>
          <li className="">
            <Link to="/home">
              {" "}
              <img src={home} alt="" className="h-6" />
            </Link>
          </li>
        </section>
      </ul>
    </details>
  );
}

export default ProfileMenu;
