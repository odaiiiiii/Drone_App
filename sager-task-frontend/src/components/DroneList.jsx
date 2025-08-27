import React, { useState } from "react";
import "../styles/droneList.css";
import DroneItem from "./DroneItem";
import { CgClose } from "react-icons/cg";

function DroneList({ drones, selectedDrone, onDroneClick }) {
  const [activeTab, setActiveTab] = useState("drones");

  return (
    <div className="droneList">
      <div className="droneList-title">
        <h4>DRONE FLYING</h4>
        <div className="close-btn">
          <CgClose />
        </div>
      </div>

      <div className="tabs">
        <div
          className={activeTab === "drones" ? "tab active" : "tab"}
          onClick={() => setActiveTab("drones")}
        >
          <h5>Drones</h5>
        </div>
        <div className={`tab disabled`}>
          <h5> Flight History</h5>
        </div>
      </div>

      <div className="horizontal-line"></div>

      <div className="droneItems-container">
        {drones && drones.length > 0 ? (
          drones.map((drone) => (
            <div
              key={drone.serial}
              onClick={() => onDroneClick(drone.serial)}
              style={{
                cursor: "pointer",
                backgroundColor:
                  selectedDrone === drone.serial ? "#222" : "transparent",
              }}
            >
              <DroneItem
                name={drone.name}
                serial={drone.serial}
                pilot={drone.pilot}
                registration={drone.registration}
                organization={drone.organization}
                isAllowed={drone.allowed}
                status={drone.status}
              />
              <div className="horizontal-line"></div>
            </div>
          ))
        ) : (
          <p className="noDrones"></p>
        )}
      </div>
    </div>
  );
}

export default DroneList;
