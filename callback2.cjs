//  Problem 2: Write a function that will return all lists that belong
//  to a board based on the boardID that is passed to it from the given
//  data in lists.json. Then pass control back to the code that called
//  it by using a callback function.

const lists = require("./lists.json");

function getListsByBoardId(boardId, callback) {
  setTimeout(() => {
    const result = lists[boardId];

    if (result) {
      callback(null, result);
    } else {
      callback("No lists for this board");
    }
  }, 2000);
}

module.exports = getListsByBoardId;
