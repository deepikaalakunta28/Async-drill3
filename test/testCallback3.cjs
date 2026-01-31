const getCardsByListId = require("../callback3.cjs");

getCardsByListId("qwsa221", (err, cards) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("Cards found:");
    console.log(cards);
  }
});
