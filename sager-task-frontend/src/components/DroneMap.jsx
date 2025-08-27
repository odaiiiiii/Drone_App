import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "../styles/droneMap.css";
import drone from "../logo/drone.svg";

const ARROW_INTERVAL = 30;

const createDroneIcon = (yaw, allowed) => {
  const color = allowed ? "#0FC90F" : "red";
  return L.divIcon({
    html: `<div class="drone-icon" style="background-color: ${color};">
             <img src="${drone}" style="transform: rotate(${yaw}deg);" />
           </div>`,
    className: "",
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

const getArrowEnd = (coords, yaw, length = 0.0005) => {
  const angle = (yaw - 90) * (Math.PI / 180);
  const lat = coords[0] + length * Math.sin(angle);
  const lng = coords[1] + length * Math.cos(angle);
  return [lat, lng];
};

function FlyToDrone({ drone }) {
  const map = useMap();
  useEffect(() => {
    if (drone) map.flyTo(drone.coordinates, 18);
  }, [drone?.serial, map]);
  return null;
}

function DroneMap({ drones, selectedDrone, onDroneClick }) {
  const selected = drones.find((d) => d.serial === selectedDrone);

  return (
    <div className="droneMapWrapper">
      <MapContainer
        center={[31.95, 35.93]}
        zoom={18}
        className="droneMapContainer"
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
        {selected && <FlyToDrone drone={selected} />}

        {drones.map((drone) => {
          const path = drone.path.length > 0 ? drone.path : [drone.coordinates];
          const flightTime = Math.floor((Date.now() - drone.startTime) / 1000);
          const now = Date.now();
          let showArrow = false;
          if (
            !drone.lastArrowTime ||
            (now - drone.lastArrowTime) / 1000 >= ARROW_INTERVAL
          ) {
            showArrow = true;
            drone.lastArrowTime = now;
          }

          return (
            <React.Fragment key={drone.serial}>
              <Marker
                position={drone.coordinates}
                icon={createDroneIcon(drone.yaw, drone.allowed)}
                eventHandlers={{
                  click: () => onDroneClick && onDroneClick(drone.serial),
                }}
              >
                <Tooltip
                  className="Tooltip"
                  direction="top"
                  offset={[0, -10]}
                  opacity={1}
                >
                  <div className="tooltipContent">
                    <p className="tooltipContent-name">
                      <strong>{drone.name}</strong>
                    </p>
                    <div className="tooltipContent-grid">
                      <div className="tooltipContent-row">
                        <span className="tooltipContent-title">Altitude:</span>
                        <span className="tooltipContent-title">
                          Flight Time:
                        </span>
                      </div>
                      <div className="tooltipContent-row">
                        <span className="tooltipContent-subTitle">
                          {drone.altitude} m
                        </span>
                        <span className="tooltipContent-subTitle">
                          {flightTime} s
                        </span>
                      </div>
                    </div>
                  </div>
                </Tooltip>
              </Marker>

              {path.length > 1 && (
                <Polyline
                  positions={path}
                  color={drone.allowed ? "#0FC90F" : "red"}
                />
              )}

              {showArrow && (
                <Polyline
                  positions={[
                    drone.coordinates,
                    getArrowEnd(drone.coordinates, drone.yaw),
                  ]}
                  color="yellow"
                  weight={2}
                />
              )}
            </React.Fragment>
          );
        })}
      </MapContainer>

      <div className="redDroneCounter">
        <span className="counterCircle">
          {drones.filter((d) => !d.allowed).length}
        </span>
        <h5>Drone flying</h5>
      </div>
    </div>
  );
}

export default DroneMap;
