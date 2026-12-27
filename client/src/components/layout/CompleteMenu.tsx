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

function CompleteMenu({ invert = "", opacity = "" }) {
  return (
    <details className="w-full z-10 flex justify-end text-primary-foreground">
      <summary className="p-4 list-none">
        <img src={hamMenu} alt="" className={`h-8 ${invert} ${opacity} `} />
      </summary>

      <ul
        className="fixed inset-x-0 top-16 backdrop-blur-md bg-black/80 list-none w-full h-dvh text-xl 
        flex flex-col items-end gap-8 p-8 tracking-tighter font-light"
      >
        <li>
          <Link to="/feed">Meet People</Link>
        </li>
        <li>
          <Link to="/contacts">Friends</Link> {/* Chat*/}
        </li>
        <li>
          <Link to="/mailbox">Inbox</Link>
        </li>

        <br />

        <li>
          <Link to="/daily-learning">Continue</Link> {/* daily lessons */}
        </li>
        <li>
          <Link to="/free-review">Review</Link>
        </li>
        <details>
          <summary className="flex gap-4 justify-end items-center">
            <img src={arrowDown} alt="" className="h-2" /> Progress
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

        <br />

        <section className="flex items-center gap-5">
          <li className="border py-1 px-4 text-sm flex items-center gap-2">
            <img
              src="/icons/arrow-right.svg"
              alt=""
              className="h-2 w-2 invert"
            />
            <Link to="/plans">Plans: Unlock all the posibilities</Link>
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
      </ul>
    </details>
  );
}

export default CompleteMenu;
