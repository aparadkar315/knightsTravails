function getNeighbours(currPos) {
  const neighbours = [
    [currPos[0] + 2, currPos[1] - 1],
    [currPos[0] + 2, currPos[1] + 1],
    [currPos[0] + 1, currPos[1] + 2],
    [currPos[0] - 1, currPos[1] + 2],
    [currPos[0] - 2, currPos[1] + 1],
    [currPos[0] - 2, currPos[1] - 1],
    [currPos[0] - 1, currPos[1] - 2],
    [currPos[0] + 1, currPos[1] - 2],
  ];

  let validNeighbours = [];

  for (const neighbour of neighbours) {
    if (isValidNeighbour(neighbour)) {
      validNeighbours.push(neighbour);
    }
  }

  return validNeighbours;
}

function isValidNeighbour(neighbour) {
  if (
    neighbour[0] >= 0 &&
    neighbour[0] <= 7 &&
    neighbour[1] >= 0 &&
    neighbour[1] <= 7
  )
    return true;
  return false;
}

function knightMoves(src, dest) {
  const queue = [
    {
      position: src,
      path: [src],
    },
  ];

  const visited = new Set();
  visited.add(src.toString());

  while (queue.length > 0) {
    const currPos = queue.shift();
    const [x, y] = currPos.position;

    if (x === dest[0] && y === dest[1]) {
      return currPos.path;
    }

    const neighbours = getNeighbours(currPos.position);
    for (const neighbour of neighbours) {
      const key = neighbour.toString();
      if (!visited.has(key)) {
        queue.push({
          position: neighbour,
          path: [...currPos.path, neighbour],
        });
      }
    }
  }
}

function printMoves(src, dest) {
  const path = knightMoves(src, dest);

  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);

  for (const position of path) {
    console.log(position);
  }
}

printMoves([3, 3], [4, 3]);
