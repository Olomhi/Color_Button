import React, { useState } from "react";
import "./Color_Button.css";
const colors = [
  { colourName: "Red", hex: "#e31818" },
  { colourName: "Blue", hex: "#0b3cff" },
  { colourName: "Green", hex: "#1b9b23" },
  { colourName: "Yellow", hex: "#fff056" },
  { colourName: "Purple", hex: "#7b2db3" },
  { colourName: "Orange", hex: "#f5a623" },
  { colourName: "Pink", hex: "#ffb6c1" },
  { colourName: "Cyan", hex: "#00e5ee" },
  { colourName: "Brown", hex: "#7a2d25" },
  { colourName: "Grey", hex: "#b3a8b5ff" },
];

const Color_Button = () => {
  const [main, setMain] = useState({});
  return (
    <div className="Color_Container">
      <div className="Color_Container_Wrapper">
        <h1>Color Click</h1>
        <div className="Buttons">
          {colors.map((cl) => (
            <button
              className="Color_Btn"
              key={cl.colourName}
              style={{ backgroundColor: cl.hex }}
              onClick={() => setMain(cl)}
            >
              {cl.colourName}
            </button>
          ))}
        </div>
        <div className="Card">
          <div
            className="Color_Disp"
            style={{ backgroundColor: main.colourName }}
          >
            {" "}
            {/* Current Color:{main.colourName} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Color_Button;
