import React, { useState } from "react";
import "../styles/droneNav.css";
import navLogo from "../logo/sager_log.svg";
import bellIcon from "../logo/bell.svg";
import captureIcon from "../logo/capture-svgrepo-com.svg";
import languageIcon from "../logo/language-svgrepo-com.svg";

function DroneNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="navMain">
      <div className="leftNav">
        <img src={navLogo} alt="logo" />
      </div>

      <div className="menuBtn" onClick={toggleMenu}>
        ☰
      </div>

      <div className={`rightNav ${menuOpen ? "open" : ""}`}>
        <div className="icons">
          <img src={captureIcon} alt="" />
          <img src={languageIcon} alt="" />
          <img src={bellIcon} alt="" />
        </div>
        <div className="rightNav-info">
          <div className="gray-column"></div>
          <div className="info">
            <h5 className="hello">
              {" "}
              Hello ,<span className="name"> Odai Adawi</span>
            </h5>
            <h5 className="job-title">Frontend developer</h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DroneNav;
