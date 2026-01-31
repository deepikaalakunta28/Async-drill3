const getListsByBoardId = require("../callback2.cjs");

getListsByBoardId("mcu453ed", (err, lists) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("Lists found:");
    console.log(lists);
  }
});
