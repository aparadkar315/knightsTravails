function knightMoves(src, dest) {
  let queue = [];
  let shortestPath = [];
  queue.push(src);

  if (!queue.includes(dest)) {
    function possibleMoves(currPos) {
      if (queue.length === 0) return;
      const nextPos = [
        [currPos[0] + 2, currPos[1] - 1],
        [currPos[0] + 2, currPos[1] + 1],
        [currPos[0] + 1, currPos[1] + 2],
        [currPos[0] - 1, currPos[1] + 2],
        [currPos[0] - 2, currPos[1] + 1],
        [currPos[0] - 2, currPos[1] - 1],
        [currPos[0] - 1, currPos[1] - 2],
        [currPos[0] + 1, currPos[1] - 2],
      ];
      for (let i = 0; i < nextPos.length; i++) {
        if (
          nextPos[i][0] >= 0 &&
          nextPos[i][0] <= 7 &&
          nextPos[i][1] >= 0 &&
          nextPos[i][1] <= 7 &&
          !queue.includes(nextPos[i]) &&
          !shortestPath.includes(nextPos[i])
        ) {
          queue.push(nextPos[i]);
        }
      }
      shortestPath.push(queue[0]);
      queue.shift();
      possibleMoves(queue[0]);
    }
  } else {
    shortestPath.push(dest);
  }

  console.log();
}
