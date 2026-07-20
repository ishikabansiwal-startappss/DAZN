import { createContext, useEffect, useState } from "react";
import socket from "./socket";

export const SocketContext = createContext();

const SocketProvider = ({ children }) => {
  const [matches, setMatches] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);
    });

    socket.on("fixtures", (fixtures) => {
      setMatches(fixtures);
    });

    socket.on("match-update", (updatedMatch) => {
      setMatches((prev) =>
        prev.map((match) =>
          match.id === updatedMatch.id ? updatedMatch : match
        )
      );
    });

    socket.on("match-event", (event) => {
      setEvents((prev) => [event, ...prev]);
    });

    return () => {
      socket.off("connect");
      socket.off("fixtures");
      socket.off("match-update");
      socket.off("match-event");
    };
  }, []);

  return (
    <SocketContext.Provider
      value={{
        matches,
        events,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;