const getBoardById = require("./callback1.cjs");
const getListsByBoardId = require("./callback2.cjs");
const getCardsByListId = require("./callback3.cjs");

function getAllCardsForThanos() {

  getBoardById("mcu453ed", (err, board) => {
    if (err) return console.log(err);

    console.log("Board:", board);

    getListsByBoardId(board.id, (err, lists) => {
      if (err) return console.log(err);

      let completed = 0;
      const allCards = {};

      lists.forEach(list => {
        getCardsByListId(list.id, (err, cards) => {

          // If no cards found, store empty array instead of stopping
          if (err) {
            allCards[list.name] = [];
          } else {
            allCards[list.name] = cards;
          }

          completed++;

          if (completed === lists.length) {
            console.log("All cards for Thanos:");
            console.log(allCards);
          }
        });
      });
    });
  });
}

module.exports = getAllCardsForThanos;
