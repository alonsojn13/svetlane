import { useEffect } from "react";
import Menu from "./Menu";
import { jwtDecode } from "jwt-decode";
import useGenericGet from "@/hooks/useGenericGet";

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
    <header className="w-full sticky flex items-center justify-between z-20 bg-black text-white">
      <div>
        <Menu invert="invert"/>
      </div>

      <div className="flex items-center gap-2">
        <img src="/icons/uk.png" alt="" className="h-8 w-10" />
        <div className="flex flex-col text-sm">
          <span>English</span>
          <span>C1 Level</span>
        </div>
      </div>

      <div className="p-4">
        {data && (
          <img src={data.avatarUrl} alt="" className="h-10 w-10 object-cover" />
        )}
      </div>
    </header>
  );
}

export default SiteHeader;
