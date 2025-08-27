import React, { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const DroneContext = createContext();

export const DroneProvider = ({ children }) => {
  const [drones, setDrones] = useState([]);

  useEffect(() => {
    const socket = io("http://localhost:9013");

    socket.on("connect", () => console.log(" Connected to WebSocket server"));

    socket.on("message", (data) => {
      if (data?.features) {
        setDrones((prevDrones) => {
          const updatedDrones = [...prevDrones];
          data.features.forEach((f) => {
            const serial = f.properties.serial;
            const coords = [
              f.geometry.coordinates[1],
              f.geometry.coordinates[0],
            ];

            const index = updatedDrones.findIndex((d) => d.serial === serial);
            const newDrone = {
              serial,
              registration: f.properties.registration,
              name: f.properties.name,
              altitude: f.properties.altitude,
              pilot: f.properties.pilot,
              organization: f.properties.organization,
              yaw: f.properties.yaw,
              coordinates: coords,
              status: f.properties.altitude > 0 ? "active" : "inactive",
              allowed: f.properties.registration.split("-")[1].startsWith("B"),
              startTime: updatedDrones[index]?.startTime || Date.now(),
              path: updatedDrones[index]?.path
                ? [...updatedDrones[index].path, coords]
                : [coords],
              lastArrowTime: updatedDrones[index]?.lastArrowTime || Date.now(),
            };

            if (index !== -1) {
              updatedDrones[index] = newDrone; 
            } else {
              updatedDrones.push(newDrone); 
            }
          });
          return updatedDrones;
        });
      }
    });

    socket.on("disconnect", () =>
      console.log(" Disconnected from WebSocket server")
    );

    return () => socket.disconnect();
  }, []);

  return (
    <DroneContext.Provider value={{ drones, setDrones }}>
      {children}
    </DroneContext.Provider>
  );
};

export const useDrones = () => useContext(DroneContext);
