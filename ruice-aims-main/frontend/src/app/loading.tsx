import React from "react";

const Loading = () => {
  return (
    <div className="w-screen h-screen bg-white grid place-items-center max-w-full">
      <div className="w-[10vmax] h-[10vmax] border-solid border-b-[5px] border-[rgb(0, 0, 0, 0.719)] rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;
