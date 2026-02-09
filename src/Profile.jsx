import React from "react";



const Profile = () => {


    const posts = [
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
  "https://media.istockphoto.com/id/612520134/vector/girl-icon-cartoon-single-avatar-people-icon.jpg?s=612x612&w=0&k=20&c=DiBfKRoHjMpR1Ncm77ZxQLEGaq5JTD-0ddQTy0EkRT0=",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb",
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
];
  return (
    <div className="min-h-screen  text-black px-4 sm:px-8 py-6">
      <div className="max-w-4xl mx-auto">

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI59YDQvamNe-O2hOSimQyzzbayd1tIJQjHA&s"
            alt="profile"
            className="w-28 h-28 rounded-full object-cover"
          />

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4">
              <h2 className="text-xl font-semibold">jane_doe</h2>
              <div className="flex gap-2">
                <button className="px-4 py-1 bg-blue-600 rounded-md text-sm hover:bg-gray-700">
                  Edit Profile
                </button>
                <button className="px-4 py-1 bg-blue-600 rounded-md text-sm hover:bg-gray-700">
                  Share Profile
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex justify-center sm:justify-start gap-6 mt-4 text-sm">
              <p>
                <span className="font-semibold">9</span> posts
              </p>
              <p>
                <span className="font-semibold">1.2k</span> followers
              </p>
              <p>
                <span className="font-semibold">320</span> following
              </p>
            </div>

            {/* Bio */}
            <div className="mt-4 text-sm">
              <p className="font-semibold">Jane Doe</p>
              <p className="text-gray-400">
                Digital creator ✨ | Travel | Lifestyle
              </p>
              <a
                href="#"
                className="text-blue-400 text-sm"
              >
                www.janedoe.com
              </a>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-800 mt-10 pt-4 flex justify-center gap-8 text-sm uppercase tracking-wide">
          <span className="font-semibold border-b border-white pb-2 cursor-pointer">
            Posts
          </span>
          <span className="text-gray-400 cursor-pointer">
            Saved
          </span>
          <span className="text-gray-400 cursor-pointer">
            Tagged
          </span>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-3 gap-1 mt-4">
          {posts.map((post, index) => (
            <div
              key={index}
              className="aspect-square overflow-hidden"
            >
              <img
                src={post}
                alt="post"
                className="w-full h-full object-cover hover:opacity-80 transition"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Profile;
