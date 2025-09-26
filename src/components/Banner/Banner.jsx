import React from "react";
import imgbg from "../../assets/vector1.png";

const Banner = ({ inProgress, resolved }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* In-Progress Card */}
      <div className="bg-gradient-to bg-[#422AD5] grid grid-cols-3 items-center justify-center rounded-2xl p-4 shadow-lg">
        <img className="h-20 md:h-full" src={imgbg} alt="in-progress" />
        <div className="w-full grid items-center justify-center text-xl md:text-2xl font-bold text-center text-white">
          <p>In-Progress</p>
          <p>{inProgress}</p>
        </div>
        <img className="h-20 md:h-full scale-x-[-1]" src={imgbg} alt="in-progress" />
      </div>

      {/* Resolved Card */}
      <div className="bg-gradient-to-r from-green-400 to-teal-500 grid grid-cols-3 items-center justify-center rounded-2xl p-4 shadow-lg">
        <img className="h-20 md:h-full" src={imgbg} alt="resolved" />
        <div className="w-full grid items-center justify-center text-xl md:text-2xl font-bold text-center text-white">
          <p>Resolved</p>
          <p>{resolved}</p>
        </div>
        <img className="h-20 md:h-full scale-x-[-1]" src={imgbg} alt="resolved" />
      </div>
    </div>
  );
};

export default Banner;
