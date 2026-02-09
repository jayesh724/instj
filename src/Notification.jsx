 // src/components/Notifications.js
import React from "react";

const notifications = [
  {
    id: 1,
    type: "like",
    user: "john_doe",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    time: "2h ago",
    postImage: "https://via.placeholder.com/50",
  },
  {
    id: 2,
    type: "comment",
    user: "jane_smith",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    time: "3h ago",
    comment: "Amazing photo!",
    postImage: "https://via.placeholder.com/50",
  },
  {
    id: 3,
    type: "follow",
    user: "alice_wonder",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    time: "5h ago",
  },
];

const NotificationItem = ({ notification }) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200">
      <img
        src={notification.avatar}
        alt={notification.user}
        className="w-12 h-12 rounded-full mr-4"
      />
      <div className="flex-1">
        {notification.type === "like" && (
          <p className="text-gray-800">
            <span className="font-semibold">{notification.user}</span> liked your photo.
          </p>
        )}
        {notification.type === "comment" && (
          <p className="text-gray-800">
            <span className="font-semibold">{notification.user}</span> commented: "{notification.comment}"
          </p>
        )}
        {notification.type === "follow" && (
          <p className="text-gray-800">
            <span className="font-semibold">{notification.user}</span> started following you.
          </p>
        )}
        <span className="text-gray-400 text-sm">{notification.time}</span>
      </div>
      {notification.postImage && (
        <img
          src={notification.postImage}
          alt="post"
          className="w-12 h-12 object-cover rounded"
        />
      )}
      {notification.type === "follow" && (
        <button className="ml-2 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
          Follow
        </button>
      )}
    </div>
  );
};

const Notifications = () => {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-white p-4">
      <h2 className="text-xl font-bold text-center mb-4">Notifications</h2>
      <div>
        {notifications.map((n) => (
          <NotificationItem key={n.id} notification={n} />
        ))}
      </div>
    </div>
  );
};

export default Notifications;
