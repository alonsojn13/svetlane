import useGenericGet from "@/hooks/useGenericGet";
import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";

function Home() {
  const { data, error, loading, getItem } = useGenericGet();

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  const id = decoded?.sub;

  console.log(token);
  console.log(id);

  useEffect(() => {
    if (id) {
      getItem("/users/" + id);
    }
  }, []);
  useEffect(() => {
    console.log("DATA:", data);
  }, [data]);

  return (
    <div className="m-4">
      <h1>Welcome, {data && <span>{data.name} {data.lastname} </span> } </h1>
    </div>
  );
}

export default Home;
