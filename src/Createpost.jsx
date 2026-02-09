import React from 'react'


// import React, { useState } from "react";

// const CreatePost ()  {
//   const [image, setImage] = useState(null);
//   const [caption, setCaption] = useState("");

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(URL.createObjectURL(file));
//     }
//   };

//   const handlePost = () => {
//     if (!image) {
//       alert("Please select an image");
//       return;
//     }
//     alert("Post created successfully!");
//     setImage(null);
//     setCaption("");
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center px-4">
//       <div className="bg-white w-full max-w-md rounded-xl shadow-lg overflow-hidden">

//         {/* Header */}
//         <div className="border-b px-4 py-3 text-center font-semibold">
//           Create New Post
//         </div>

//         {/* Image Upload */}
//         {!image ? (
//           <label className="flex flex-col items-center justify-center h-80 cursor-pointer">
//             <span className="text-5xl mb-4">📷</span>
//             <p className="text-gray-600 mb-2">
//               Drag photos here
//             </p>
//             <p className="text-blue-500 font-semibold">
//               Select from computer
//             </p>
//             <input
//               type="file"
//               accept="image/*"
//               hidden
//               onChange={handleImageChange}
//             />
//           </label>
//         ) : (
//           <img
//             src={image}
//             alt="Preview"
//             className="w-full h-80 object-cover"
//           />
//         )}

//         {/* Caption */}
//         <div className="p-4 border-t">
//           <textarea
//             placeholder="Write a caption..."
//             value={caption}
//             onChange={(e) => setCaption(e.target.value)}
//             className="w-full resize-none border-none focus:ring-0 outline-none text-sm"
//             rows="3"
//           />

//           <button
//             onClick={handlePost}
//             className="w-full bg-blue-500 text-white py-2 rounded-md mt-3 hover:bg-blue-600 transition"
//           >
//             Share
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default CreatePost;
