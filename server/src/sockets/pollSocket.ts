import { Server } from "socket.io";

export const initializeSocket = (
  io: Server
) => {
  io.on("connection", (socket) => {
    console.log("User Connected");

    socket.on(
      "joinPoll",
      (pollId: string) => {
        socket.join(pollId);
      }
    );

    socket.on("vote", (poll) => {
      io.to(poll._id).emit(
        "voteUpdated",
        poll
      );
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });
  });
};