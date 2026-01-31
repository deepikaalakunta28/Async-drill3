// Problem 3: Write a function that will return all cards that belong 
// to a particular list based on the listID that is passed to it from 
// the given data in cards.json. Then pass control back to the code 
// that called it by using a callback function.
const cards = require("./cards.json");

function getCardsByListId(listId, callback) {
  setTimeout(() => {
    const result = cards[listId];

    if (result) {
      callback(null, result);
    } else {
      callback("No cards found for this list");
    }
  }, 2000);
}

module.exports = getCardsByListId;
