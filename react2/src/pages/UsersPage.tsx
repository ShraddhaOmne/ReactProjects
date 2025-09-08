import { useEffect, useState } from "react";
import User from "../components/user";
import { type UserType } from "../types/usertype";

export default function UsersPage() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);
  const [skip, setSkip] = useState(0);
  const limit = 10;
  const fetchUsers = async (skipValue: number) => {
    setLoading(true);
    // try {
    //   const res = await fetch(`https://dummyjson.com/users?limit=10&skip=${skipValue}`);
    //   const data = await res.json();
    //   setUsers(data.users);
    // } 
    try {
      const res = await fetch(`http://localhost:8089/api/v1/users/all/${limit}/${skipValue}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch users: ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      setUsers(data.users ?? data);
    }
    catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(skip);
  }, [skip]);

  if (loading) return <p className="text-center">Loading...</p>;

  // return (
  //   <div className="p-6">
  //     <h2 className="text-2xl font-bold mb-4">Users List</h2>
  //     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
  //       {users.map((user) => (
  //         <User key={user.id} user={user} />
  //       ))}
  //     </div>
  //     <div className="flex justify-center mt-6">
  //       <button
  //         onClick={() => setSkip(skip + 10)}
  //         className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
  //         Next
  //       </button>
  //     </div>
  //   </div>
  // );
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Users List</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <User key={user.id} user={user} />
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        {/* Previous Button */}
        {skip > 0 && (
          <button
            onClick={() => setSkip(skip - limit)}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg shadow-md hover:bg-gray-600 transition"
          >
            Previous
          </button>
        )}

        {/* Next Button */}
        <button
          onClick={() => setSkip(skip + limit)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
