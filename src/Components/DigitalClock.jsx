import React, { useEffect, useState } from "react";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const hours = String(time.getHours()).padStart(2, "0");
  const minutes = String(time.getMinutes()).padStart(2, "0");
  const seconds = String(time.getSeconds()).padStart(2, "0");

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]
      relative overflow-hidden">

      <div className="absolute w-[500px] h-[500px] bg-purple-500/30 
        blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[500px] h-[500px] bg-pink-500/30 
        blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      <div className="relative z-10 
        backdrop-blur-2xl bg-white/10 
        border border-white/20 
        px-14 py-10 rounded-3xl 
        shadow-[0_20px_80px_rgba(0,0,0,0.6)]
        transition-all duration-500 
        hover:scale-[1.04] hover:rotate-[0.5deg]">

        <div className="flex items-center justify-center gap-8 text-white">

          <div className="flex flex-col items-center">
            <span className="text-6xl md:text-7xl font-extrabold drop-shadow-[0_0_25px_rgba(255,255,255,0.35)]">
              {hours}
            </span>
            <span className="text-sm tracking-widest text-white/70 mt-1">
              HRS
            </span>
          </div>

          <span className="text-5xl font-bold text-white/60">:</span>

          <div className="flex flex-col items-center">
            <span className="text-6xl md:text-7xl font-extrabold drop-shadow-[0_0_25px_rgba(255,255,255,0.35)]">
              {minutes}
            </span>
            <span className="text-sm tracking-widest text-white/70 mt-1">
              MIN
            </span>
          </div>

          <span className="text-5xl font-bold text-white/60">:</span>

          <div className="flex flex-col items-center">
            <span className="text-6xl md:text-7xl font-extrabold text-pink-400 
              drop-shadow-[0_0_25px_rgba(236,72,153,0.8)]">
              {seconds}
            </span>
            <span className="text-sm tracking-widest text-white/70 mt-1">
              SEC
            </span>
          </div>
        </div>
         {/* day and date code year */}

        <div className="w-24 h-[2px] 
          bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 
          mx-auto my-6 rounded-full animate-pulse" />

        <p className="text-xl text-white/90 text-center font-semibold tracking-wider">
          {time.toLocaleDateString("en-US", { weekday: "long" })}
        </p>

        <p className="text-lg text-white/70 text-center mt-1">
          {time.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
    </div>
  );
};

export default DigitalClock;