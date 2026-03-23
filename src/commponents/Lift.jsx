import React, { useState, useEffect } from "react";

export default function LiftDesignUI() {
  const [currentFloor, setCurrentFloor] = useState(0);
  const [targetFloor, setTargetFloor] = useState(null);
  const [doorOpen, setDoorOpen] = useState(false); // ⭐ NEW

  // Lift movement logic
  useEffect(() => {
    if (targetFloor === null) return;

    // 🚪 movement start → door close
    setDoorOpen(false);

    if (currentFloor < targetFloor) {
      const interval = setInterval(() => {
        setCurrentFloor((prev) => prev + 1);
      }, 800);

      return () => clearInterval(interval);
    }

    if (currentFloor > targetFloor) {
      const interval = setInterval(() => {
        setCurrentFloor((prev) => prev - 1);
      }, 800);

      return () => clearInterval(interval);
    }

    // 🎯 destination reached
    if (currentFloor === targetFloor) {
      setTimeout(() => {
        setDoorOpen(true); // 🚪 open
        setTargetFloor(null);
      }, 500);
    }
  }, [targetFloor, currentFloor]);

  // Button click
  const goToFloor = (floor) => {
    setTargetFloor(floor);
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-[#0f172a] via-[#4c1d95] to-[#020617] flex items-center justify-center text-white">
      
      <div className="grid grid-cols-2 gap-10 p-10 rounded-3xl bg-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.6)]">

        {/* Lift Shaft */}
        <div className="relative h-[420px] w-[140px] bg-black/40 rounded-2xl border border-white/20 overflow-hidden">

          {/* Floor Lines */}
          {[0,1,2,3,4,5,6,7].map((f)=> (
            <div key={f} className="absolute w-full h-[1px] bg-white/10" style={{bottom: `${f*50}px`}} />
          ))}

          {/* Lift Box */}
          <div 
            className="absolute w-full flex justify-center transition-all duration-1000"
            style={{ bottom: `${currentFloor * 50}px` }}
          >
            <div className="w-[100px] h-[50px] bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 rounded-lg shadow-lg relative overflow-hidden">

              {/* 🚪 Doors (Dynamic) */}
              <div className="absolute inset-0 flex">
                <div 
                  className={`w-1/2 bg-gray-900 transition-all duration-1000 ${
                    doorOpen ? "-translate-x-full" : "translate-x-0"
                  }`}
                />
                <div 
                  className={`w-1/2 bg-gray-900 transition-all duration-1000 ${
                    doorOpen ? "translate-x-full" : "translate-x-0"
                  }`}
                />
              </div>

              {/* Glow */}
              <div className="absolute inset-0 bg-white/10 blur-md" />
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="flex flex-col gap-6">

          {/* Display */}
          <div className="text-center p-5 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-white/20 shadow-inner">
            <h1 className="text-3xl font-bold tracking-widest animate-pulse">
              FLOOR {currentFloor}
            </h1>
            <p className="text-sm text-gray-300">
              {targetFloor === null ? "Idle" : "Moving"}
            </p>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-3 gap-4">
            {[0,1,2,3,4,5,6,7].map((num)=> (
              <div
                key={num}
                onClick={() => goToFloor(num)}
                className="p-4 rounded-xl bg-gradient-to-br from-pink-500 to-red-500 text-center font-bold shadow-lg hover:scale-110 transition-all cursor-pointer"
              >
                {num}
              </div>
            ))}
          </div>

          {/* Door Controls */}
          <div className="flex gap-4">
            <div
              onClick={() => setDoorOpen(true)}
              className="flex-1 p-3 text-center rounded-xl bg-green-500 hover:scale-105 transition cursor-pointer"
            >
              OPEN
            </div>
            <div
              onClick={() => setDoorOpen(false)}
              className="flex-1 p-3 text-center rounded-xl bg-red-500 hover:scale-105 transition cursor-pointer"
            >
              CLOSE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}