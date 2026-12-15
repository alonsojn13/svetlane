import useGenericGet from "@/hooks/useGenericGet";
import { useEffect } from "react";


function UserProfile() {
  const {
    data: user,
    loading,
    error,
    getItem,
  } = useGenericGet();

  useEffect(() => {
    getItem("/users/1");
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Could not load user.</p>;
  }

  if (!user) {
    return <p>No user found.</p>;
  }

  return (
    <div>
      <h1>
        {user.name} {user.lastname}
      </h1>

      <p>{user.biography}</p>
      <p>{user.email}</p>
    </div>
  );
}

export default UserProfile;