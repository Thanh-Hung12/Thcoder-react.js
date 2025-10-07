import React from "react";

const CardItem = () => {
  //tạo mảng card chứa avatar, name , job
  const card = [
    {
      avatar: "https://randomuser.me/api/portraits/lego/1.jpg",
      name: "Leanne Graham",
      job: "Senior Javascript Developer",
    },
    {
      avatar: "https://randomuser.me/api/portraits/lego/2.jpg",
      name: "Ervin Howell",
      job: "Junior Javascript Developer",
    },
    {
      avatar: "https://randomuser.me/api/portraits/lego/3.jpg",
      name: "Clementine Bauch",
      job: "Junior Javascript Developer",
    },
    {
      avatar: "https://randomuser.me/api/portraits/lego/4.jpg",
      name: "Patricia Lebsack",
      job: "Senior Javascript Developer",
    },
    {
      avatar: "https://randomuser.me/api/portraits/lego/5.jpg",
      name: "Chelsey Dietrich",
      job: "Senior Javascript Developer",
    },
    {
      avatar: "https://randomuser.me/api/portraits/lego/6.jpg",
      name: "Mrs. Dennis Schulist",
      job: "Senior Javascript Developer",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {card.map((item, index) => (
          <div key={index} className="border p-4 rounded-lg shadow-lg">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-32 h-32 mx-auto mb-4 rounded-full border border-gray-500"
            />
            <h2 className="text-xl font-semibold text-center mb-2">
              {item.name}
            </h2>
            <p className="text-gray-600 text-center">{item.job}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default CardItem;
