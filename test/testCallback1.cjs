const getBoardById = require("../callback1.cjs");
getBoardById("mcu453ed", (err, board) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("Board found:");
    console.log(board);
  }
});
