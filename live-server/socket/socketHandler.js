const fixtures = require("../data/fixtures");
const updateMatch = require("../engine/matchEngine");

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("Client:", socket.id);

    socket.emit("fixtures", fixtures);

    const interval = setInterval(() => {
      fixtures.forEach((match) => {
        const event = updateMatch(match);

        io.emit("match-update", match);

        if (event)
          io.emit("match-event", {
            matchId: match.id,
            ...event,
          });
      });
      
    }, 5000);


    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);
      clearInterval(interval);
    });
  });
}

module.exports = socketHandler;