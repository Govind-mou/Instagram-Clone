// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { API_BASE } from "../api";

// export default function Profile({ user, onLogout }) {
//   const [followers, setFollowers] = useState([]);
//   const [following, setFollowing] = useState([]);
//   const [suggested, setSuggested] = useState([]);

//   // Fetch followers, following, and suggested users
//   useEffect(() => {
//     if (!user?._id) return;

//     const fetchData = async () => {
//       try {
//         const [followersRes, followingRes, suggestedRes] = await Promise.all([
//           axios.get(`${API_BASE}/users/${user._id}/followers`),
//           axios.get(`${API_BASE}/users/${user._id}/following`),
//           axios.get(`${API_BASE}/users/suggested`),
//         ]);
//         setFollowers(followersRes.data);
//         setFollowing(followingRes.data);
//         setSuggested(suggestedRes.data);
//       } catch (err) {
//         console.error("Error fetching profile data:", err);
//       }
//     };

//     fetchData();
//   }, [user]);

//   // Handle follow action
//   const handleFollow = async (targetUserId) => {
//     try {
//       await axios.post(`${API_BASE}/users/${targetUserId}/follow`, {
//         followerId: user?._id,
//       });
//       // Refresh following list
//       setFollowing([...following, { _id: targetUserId }]);
//       alert("You followed the user!");
//     } catch (err) {
//       console.error(err);
//       alert("Error following user.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center min-h-screen py-6 px-4 bg-gray-100">
//       <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg">
//         <h2 className="text-3xl font-bold mb-6 text-center">
//           👤 {user?.username}'s Profile
//         </h2>

//         {/* Logout Button */}
//         <button
//           onClick={onLogout}
//           className="mb-6 w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//         >
//           🚪 Logout
//         </button>

//         {/* Followers / Following Count */}
//         <div className="flex justify-around mb-6 text-center">
//           <div>
//             <p className="text-xl font-bold">{followers.length}</p>
//             <p className="text-sm text-gray-600">Followers</p>
//           </div>
//           <div>
//             <p className="text-xl font-bold">{following.length}</p>
//             <p className="text-sm text-gray-600">Following</p>
//           </div>
//         </div>

//         {/* Suggested Users */}
//         <div>
//           <h3 className="text-lg font-semibold mb-3">👥 Suggested Users</h3>
//           {suggested.length === 0 ? (
//             <p className="text-gray-600 text-sm">No suggestions right now.</p>
//           ) : (
//             suggested.map((u) => (
//               <div
//                 key={u._id}
//                 className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border shadow-sm mb-3"
//               >
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center font-bold text-white">
//                     {u.username[0].toUpperCase()}
//                   </div>
//                   <p className="font-medium">{u.username}</p>
//                 </div>
//                 <button
//                   onClick={() => handleFollow(u._id)}
//                   className="text-blue-500 hover:text-blue-700 text-sm"
//                 >
//                   Follow
//                 </button>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }















import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE } from "../api";

export default function Profile({ user, onLogout }) {
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [suggested, setSuggested] = useState([]);

  // Fetch followers, following, and suggested users
  useEffect(() => {
    if (!user?._id) return;

    const fetchData = async () => {
      try {
        const [followersRes, followingRes, suggestedRes] = await Promise.all([
          axios.get(`${API_BASE}/users/${user._id}/followers`),
          axios.get(`${API_BASE}/users/${user._id}/following`),
          axios.get(`${API_BASE}/users/suggested`),
        ]);
        setFollowers(followersRes.data);
        setFollowing(followingRes.data);
        setSuggested(suggestedRes.data);
      } catch (err) {
        console.error("Error fetching profile data:", err);
      }
    };

    fetchData();
  }, [user]);

  // Handle follow action
  const handleFollow = async (targetUserId) => {
    try {
      await axios.post(`${API_BASE}/users/${targetUserId}/follow`, {
        followerId: user?._id,
      });
      // Refresh following list
      setFollowing([...following, { _id: targetUserId }]);
      alert("You followed the user!");
    } catch (err) {
      console.error(err);
      alert("Error following user.");
    }
  };

  // Handle logout with confirmation
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      onLogout();
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen py-6 px-4 bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-3xl font-bold mb-6 text-center">
          👤 {user?.username}'s Profile
        </h2>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mb-6 w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          🚪 Logout
        </button>

        {/* Followers / Following Count */}
        <div className="flex justify-around mb-6 text-center">
          <div>
            <p className="text-xl font-bold">{followers.length}</p>
            <p className="text-sm text-gray-600">Followers</p>
          </div>
          <div>
            <p className="text-xl font-bold">{following.length}</p>
            <p className="text-sm text-gray-600">Following</p>
          </div>
        </div>

        {/* Suggested Users */}
        <div>
          <h3 className="text-lg font-semibold mb-3">👥 Suggested Users</h3>
          {suggested.length === 0 ? (
            <p className="text-gray-600 text-sm">No suggestions right now.</p>
          ) : (
            suggested.map((u) => (
              <div
                key={u._id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border shadow-sm mb-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center font-bold text-white">
                    {u.username[0].toUpperCase()}
                  </div>
                  <p className="font-medium">{u.username}</p>
                </div>
                <button
                  onClick={() => handleFollow(u._id)}
                  className="text-blue-500 hover:text-blue-700 text-sm"
                >
                  Follow
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
