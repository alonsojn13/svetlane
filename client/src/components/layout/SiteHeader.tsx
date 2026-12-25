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
  useEffect(() => {
    console.log("DATA:", data);
  }, [data]);

  return (
    <header className="w-full sticky flex items-center justify-between z-20">
      <div>
      <Menu />
      </div>

      <div className="flex gap-2">
        <img src="/icons/uk.png" alt="" className="h-6 w-6" />
        <span>English</span>
        <span>C1</span>
      </div>

      <div className="p-4">

      {data && <img src={data.avatarUrl} alt="" className="h-10 w-10 object-cover" />}
      </div>

    </header>
  );
}

export default SiteHeader;
