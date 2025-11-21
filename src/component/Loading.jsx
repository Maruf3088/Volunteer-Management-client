import React from "react";

const Loading = ({ overlay = true, size = 40 }) => {
  const spinner = (
    <div className="relative flex items-center justify-center">
      {/* Outer Ring */}
      <div
        className="animate-spin rounded-full border-[3px] border-white/10 border-t-green-400"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      />
      {/* Inner Glow */}
      <div
        className="absolute inset-0 rounded-full bg-green-400/20 blur-md animate-pulse"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      />
    </div>
  );

  if (!overlay) return spinner;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[100] bg-black/60 backdrop-blur-md">
      <div className="p-5 bg-black/40 border border-white/10 rounded-2xl shadow-2xl glass-ultra flex flex-col items-center gap-3">
        {spinner}
        <span className="text-xs font-medium text-white/70 tracking-wider">LOADING</span>
      </div>
    </div>
  );
};

export default Loading;
