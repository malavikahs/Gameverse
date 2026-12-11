
import React from "react";
import { Gamepad2 } from "lucide-react";
import "./Loading.css";

const Loading = ({ message = "Loading GameVerse..." }) => {
  return (
    <div className="loading-container">

      <div className="loading-content">

        <div className="loading-icon">
          <Gamepad2 size={55} />
        </div>

        <h2>
          GAME<span>VERSE</span>
        </h2>

        <p>{message}</p>

        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>

        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <small>Preparing your gaming experience...</small>

      </div>

    </div>
  );
};

export default Loading;
