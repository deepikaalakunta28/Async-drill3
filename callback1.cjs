// Problem 1: Write a function that will return a particular 
// board's information based on the boardID that is passed from 
// the given list of boards in boards.json and then pass control
//  back to the code that called it by using a callback function.
// */

const boards = require("./boards.json");
function getBoardById(boardId, callback) {
  setTimeout(() => {
    const board = boards.find(b => b.id === boardId);

    if (board) {
      callback(null, board);
    } else {
      callback("Board not found");
    }
  }, 2000);
}

module.exports = getBoardById;
