//  Problem 5: Write a function that will use the previously written functions to get the following information. You do not need to pass control back to the code that called it.

//     Get information from the Thanos boards
//     Get all the lists for the Thanos board
//     Get all cards for the Mind and Space lists simultaneously
const getBoardById = require("./callback1.cjs");
const getListsByBoardId = require("./callback2.cjs");
const getCardsByListId = require("./callback3.cjs");

function getMindAndSpaceCards() {

  getBoardById("mcu453ed", (err, board) => {
    if (err) return console.log(err);

    console.log("Board:", board);

    getListsByBoardId(board.id, (err, lists) => {
      if (err) return console.log(err);

      const mindList = lists.find(l => l.name === "Mind");
      const spaceList = lists.find(l => l.name === "Space");

      if (!mindList || !spaceList) {
        return console.log("Required lists not found");
      }

      let mindCards, spaceCards;

      // Fetch Mind cards (async)
      getCardsByListId(mindList.id, (err, cards) => {
        if (err) return console.log(err);
        mindCards = cards;

        if (spaceCards) {
          console.log("Mind Cards:", mindCards);
          console.log("Space Cards:", spaceCards);
        }
      });

      // Fetch Space cards (async)
      getCardsByListId(spaceList.id, (err, cards) => {
        if (err) return console.log(err);
        spaceCards = cards;

        if (mindCards) {
          console.log("Mind Cards:", mindCards);
          console.log("Space Cards:", spaceCards);
        }
      });
    });
  });
}

module.exports = getMindAndSpaceCards;
