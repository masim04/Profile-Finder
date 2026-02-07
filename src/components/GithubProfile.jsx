import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGithubUser } from "../features/github/githubSlice";
import { useGetUserQuery } from "../features/github/githubApi";

const GithubProfile = () => {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();

  const { user, loading, error } = useSelector((state) => state.github);

const {
  data: rtkUser,
  isLoading: rtkLoading,
  error: rtkError,
} = useGetUserQuery(username, { skip: !username });

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="bg-slate-900 text-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6">

        <h1 className="text-2xl font-bold text-center">
          GitHub Profile Finder
        </h1>

        {/* Input */}
        <div className="flex gap-2">
          <input
            className="flex-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button
            onClick={() => dispatch(fetchGithubUser(username))}
            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-medium transition"
          >
            Search
          </button>
        </div>

        {/* Redux Thunk Section */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-indigo-400">
            Redux Thunk Result
          </h2>

          {loading && <p className="text-slate-400">Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {user && (
            <ProfileCard user={user} />
          )}
        </div>

        {/* RTK Query Section */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-emerald-400">
            RTK Query Result
          </h2>

          {rtkLoading && <p className="text-slate-400">Loading...</p>}
          {rtkError && (
  <p className="text-red-400 text-sm">
    {rtkError?.status} — {rtkError?.data?.message || "Something went wrong"}
  </p>
)}

          {rtkUser && (
            <ProfileCard user={rtkUser} />
          )}
        </div>

      </div>
    </div>
  );
};

const ProfileCard = ({ user }) => (
  <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl">
    <img
      src={user.avatar_url}
      alt="avatar"
      className="w-16 h-16 rounded-full border border-slate-700"
    />
    <div>
      <p className="font-semibold">{user.name || "No Name"}</p>
      <p className="text-sm text-slate-400">@{user.login}</p>
      <p className="text-xs text-slate-500">
        {user.followers} followers • {user.public_repos} repos
      </p>
    </div>
  </div>
);

export default GithubProfile;
