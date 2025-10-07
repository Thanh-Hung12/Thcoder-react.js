import React from "react";

const CaseStudiesSection = () => {
  // tạo mảng story chứa image, title, description, tech
  const story = [
    {
      image: "https://d2xd1xgy7uhqas.cloudfront.net/NapaGlobal-image/6788934dec11d9d0c7cc2626-Personal%20Data%20Storage.svg",
      title: "Project 1",
      description: "Rewarding and voting management platform for GitHub open-source communities",
      tech: "Web Apps",
    },
    {
      image: "https://randomuser.me/api/portraits/lego/2.jpg",
      title: "Project 2",
      description: "A powerful blockchain-based platform for launching and growing NFT games",
      tech: "Mobile Apps",
    },
    {
      image: "https://randomuser.me/api/portraits/lego/3.jpg",
      title: "Project 3",
      description: "Best-in-class privacy and security solution for storing, managing and sharing personal data with end-to-end encryption",
      tech: "AI solutions",
    },
    {
      image: "https://randomuser.me/api/portraits/lego/4.jpg",
      title: "Project 4",
      description: "Best-in-class privacy and security solution for storing, managing and sharing personal data with end-to-end encryption.",
      tech: "Blockchain",
    },
    {
      image: "https://randomuser.me/api/portraits/lego/5.jpg",
      title: "Project 5",
      description: "Cloud virtual reality powered by Blockchain and Unreal Engine with advanced gaming, personalized experiences, NFT exchange, and crypto rewards",
      tech: "Embedded Systems",
    },
    {
      image: "https://randomuser.me/api/portraits/lego/6.jpg",
      title: "Project 6",
      description: "A brief description of the project.",
      tech: "Quality controls",
    },
  ];
  return (
    <div>
      <div className="flex gap-5 font-bold cursor-pointer justify-center mb-5">
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md">All</div>
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md">Web Apps</div>
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md"> Mobile Apps</div>
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md">AI solutions</div>
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md">Blockchain</div>
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md">Embedded Systems</div>
        <div className="bg-[#62893b] text-white px-4 py-2 rounded-md">Quality controls</div>
      </div>    
      {/* tạo mảng story chứa image, title, description, tech */}
      <div className="grid grid-cols-3 gap-4">
        {story.map((item, index) => (
          <div key={index} className="border p-4 rounded-lg shadow-lg">
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 mx-auto mb-4 rounded-full border border-gray-500"
            />
            <h2 className="text-xl font-semibold text-center mb-2">
              {item.title}
            </h2>
            <p className="text-gray-600 text-center">{item.description}</p>
            <p className="text-gray-600 text-center">{item.tech}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudiesSection;
