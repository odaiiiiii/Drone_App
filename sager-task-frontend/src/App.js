import { useDrones } from "./context/DroneContext";
import DroneMap from "./components/DroneMap";
import { useState } from "react";
import DroneNav from "./components/DroneNav";
import "./App.css";
import SideBar from "./components/SideBar";
import DroneList from "./components/DroneList";

function App() {
  const { drones } = useDrones(); 
  const [selectedDrone, setSelectedDrone] = useState(null);

  const handleDroneClick = (serial) => {
    setSelectedDrone(serial);
  };

  return (
    <>
      <DroneNav />
      <div className="mainContent">
        <SideBar />
        <DroneList
          drones={drones}
          selectedDrone={selectedDrone}
          onDroneClick={handleDroneClick}
        />
        <DroneMap
          drones={drones}
          selectedDrone={selectedDrone}
          onDroneClick={handleDroneClick}
        />
      </div>
    </>
  );
}

export default App;
