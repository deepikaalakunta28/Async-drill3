    // Problem 4: Write a function that will use the previously written 
    // functions to get the following information. You do not need to 
    // pass control back to the code that called it.


    // Get information from the Thanos boards
    // Get all the lists for the Thanos board
    // Get all cards for the Mind list simultaneously
const getBoardById = require("./callback1.cjs");
const getListsByBoardId = require("./callback2.cjs");
const getCardsByListId = require("./callback3.cjs");

function getThanosMindCards() {

  getBoardById("mcu453ed", (err, board) => {
    if (err) return console.log(err);

    console.log("Board:", board);

    getListsByBoardId(board.id, (err, lists) => {
      if (err) return console.log(err);

      console.log("Lists:", lists);

      const mindList = lists.find(list => list.name === "Mind");

      if (!mindList) return console.log("Mind list not found");

      getCardsByListId(mindList.id, (err, cards) => {
        if (err) return console.log(err);

        console.log("Mind cards:", cards);
      });
    });
  });
}

module.exports = getThanosMindCards;
