import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // fetch user from API
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(
                    "https://api.freeapi.app/api/v1/users/current-user",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`, // make sure token exists
                        },
                    }
                );

                setUser(res.data.data);
            } catch (err) {
                setError("Failed to load user");
                console.error(err);
                navigate("/login");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await axios.post(
                "https://api.freeapi.app/api/v1/users/logout",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            localStorage.removeItem("token");

            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
            localStorage.removeItem("token");
            navigate("/");
        }
    };


    if (loading) {
        return (
            <div className="text-white text-center mt-10">Loading...</div>
        );
    }

    if (error) {
        return (
            <div className="text-red-500 text-center mt-10">{error}</div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md text-center">

                {/* Avatar */}
                <img
                    src={user?.avatar || "https://i.pravatar.cc/150"}
                    alt="avatar"
                    className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-gray-700"
                />

                {/* Name */}
                <h2 className="text-2xl font-bold text-white">
                    {user?.username}
                </h2>

                {/* Email */}
                <p className="text-gray-400 mt-2">
                    {user?.email}
                </p>

                {/* Buttons */}
                <div className="mt-6 space-y-3">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg text-white font-semibold">
                        Edit Profile
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full bg-red-600 hover:bg-red-700 p-3 rounded-lg text-white font-semibold"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}