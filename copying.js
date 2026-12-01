let myRating = 4;
let friendRating = myRating;
friendRating = 5;
console.log(myRating, friendRating);

const myPlaylist = ["Road Trip", "Here Comes the Sun"];
const friendPlaylist = myPlaylist;
friendPlaylist.push("Dancing Queen");
console.log(myPlaylist);

// friendPlaylist.sort();
const sortedCopy = friendPlaylist.toSorted();
console.log(myPlaylist);
console.log(sortedCopy);

const playCounts = [12, 100, 4];
function compareNumbers(a, b) {
  return a - b;
}
console.log(playCounts.toSorted(compareNumbers));
