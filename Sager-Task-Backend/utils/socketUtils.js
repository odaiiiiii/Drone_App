const socketIO = require("socket.io");

exports.sio = (server) => {
  return socketIO(server, {
    transports: ["polling"],
    cors: { origin: "*" },
  });
};

exports.connection = (io) => {
  io.on("connection", (socket) => {
    console.log(`-> Client ${socket.id} connected`);

    const drones = [];

    const droneModels = [
      "DJI Mavic 3",
      "DJI Air 2S",
      "DJI Phantom 4 Pro",
      "DJI Mini 4 Pro",
      "DJI Inspire 2",
      "DJI Matrice 300",
      "DJI FPV",
    ];

    const pilotNames = [
      "Besher",
      "Ali",
      "Omar",
      "Sara",
      "Lina",
      "Hassan",
      "Mona",
    ];

    function randomItem(list) {
      return list[Math.floor(Math.random() * list.length)];
    }

    function makeID(length) {
      let result = "";
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    }

    function createDrone() {
      const isAllowed = Math.random() > 0.5; 
      const newDrone = {
        serial: "DRONE-" + makeID(8),
        registration: isAllowed
          ? "SD-B" + makeID(2) 
          : "SD-X" + makeID(2), 

        name: randomItem(droneModels),
        pilot: randomItem(pilotNames),
        organization: "Sager Drone",
        coords: [
          31.95 + (Math.random() - 0.5) * 0.05,
          35.93 + (Math.random() - 0.5) * 0.05,
        ],
        altitude: 30 + Math.floor(Math.random() * 50),
        yaw: Math.floor(Math.random() * 360),
      };
      drones.push(newDrone);
      console.log(`-> Drone created: ${newDrone.serial} (${newDrone.name})`);
    }

    function updateDrones() {
      drones.forEach((drone) => {
        const deltaLat = (Math.random() - 0.5) * 0.001;
        const deltaLng = (Math.random() - 0.5) * 0.001;
        drone.coords[0] += deltaLat;
        drone.coords[1] += deltaLng;

        drone.altitude += Math.floor(Math.random() * 5 - 2);
        if (drone.altitude < 10) drone.altitude = 10;
        if (drone.altitude > 100) drone.altitude = 100;

        drone.yaw += Math.floor(Math.random() * 5 - 2);
        if (drone.yaw < 0) drone.yaw += 360;
        if (drone.yaw > 360) drone.yaw -= 360;
      });
    }

    createDrone();

    setInterval(createDrone, 10000);

    setInterval(() => {
      updateDrones();

      socket.emit("message", {
        type: "FeatureCollection",
        features: drones.map((drone) => ({
          type: "Feature",
          properties: {
            serial: drone.serial,
            registration: drone.registration,
            name: drone.name,
            altitude: drone.altitude,
            pilot: drone.pilot,
            organization: drone.organization,
            yaw: drone.yaw,
          },
          geometry: {
            type: "Point",
            coordinates: [drone.coords[1], drone.coords[0]],
          },
        })),
      });
    }, 1000);

    socket.on("disconnect", () => {
      console.log(`-> Client ${socket.id} disconnected`);
    });
  });
};
