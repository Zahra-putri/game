const ANSWER = [
  [1,2,3,4,5,6],
  [4,5,6,1,2,3],
  [2,3,4,5,6,1],
  [5,6,1,2,3,4],
  [3,4,5,6,1,2],
  [6,1,2,3,4,5]
];

function getPuzzle(level){
  return {
    size: 6,
    answer: ANSWER,
    fixed: level <= 10
      ? [0,1,6,7,14,20]
      : level <= 20
        ? [0,7,14,21]
        : [7,14],
    quiz: level <= 10
      ? [10,15]
      : level <= 20
        ? [9,16,22]
        : [8,17,23,29]
  };
}
