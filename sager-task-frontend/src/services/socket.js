

import { io } from "socket.io-client";

const socket = io("ws://localhost:9013", {
});

export default socket;
