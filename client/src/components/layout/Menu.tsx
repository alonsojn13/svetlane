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


function Menu({invert = "", opacity = "" }) {


  
  return (
      <details className="w-full z-10">
        <summary className="p-4 list-none">
          <img src={hamMenu} alt="" className={`h-8 ${invert} ${opacity} `} />
        </summary>

        <ul
          className="absolute backdrop-blur-md bg-black/80 text-secondary list-none w-full h-dvh text-xl 
        flex flex-col gap-8 p-8 tracking-tighter font-light"
        >
          <li>
            <Link to="/feed">Meet People</Link>
          </li>
          <li>
            <Link to="/contacts">Friends</Link> {/* Chat*/}
          </li>
          <li>
            <Link to="/mailbox">Mailbox</Link>
          </li>

          <br />

          <li>
            <Link to="/daily-learning">Continue</Link> {/* daily lessons */}
          </li>
          <li>
            <Link to="/free-review">Review</Link>
          </li>
          <details>
            <summary className="flex gap-4 items-center">
              Progress
              <img src={arrowDown} alt="" className="h-4" />{" "}
            </summary>
            <ul className="space-y-4 mt-6">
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

          <li>
            <Link to="/plans">Plans</Link>
          </li>

          <section className="flex justify-between gap-4 mt-10">
            <ul className="flex gap-4">
              <li>
                <Link to="/home">
                  {" "}
                  <img src={home} alt="" className="h-6" />
                </Link>
              </li>
              <li>
                <Link to="/config">
                  <img src={config} alt="" className="h-6" />
                </Link>
              </li>
              <li>
                <Link to="/available-languages">
                  <img src='/icons/sp-flag.svg' alt="" className="h-6" />
                </Link>
              </li>
             
            </ul>
            <img
              onClick={() => handleLogout()}
              src={logout}
              alt=""
              className="h-6"
            />
          </section>
        </ul>
        
      </details>
  );
}

export default Menu;
