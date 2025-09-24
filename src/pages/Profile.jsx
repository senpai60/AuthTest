import React from "react";

const Profile = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center font-sans">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-sm text-center">
        {/* Profile Image */}
        <div className="w-32 h-32 mx-auto rounded-full bg-gray-600 flex items-center justify-center mb-4 overflow-hidden">
          <img
            src="https://via.placeholder.com/150"
            alt="Profile Avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold mb-2">John Doe</h2>

        {/* Bio */}
        <p className="text-gray-400 mb-6">
          Full-Stack Developer | React & Node.js Enthusiast 🚀
        </p>

        {/* Action Button */}
        <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition transform hover:scale-105">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default Profile;
