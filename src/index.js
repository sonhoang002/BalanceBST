import Tree from "./tree";

// const array = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
function randomArray(size = 10) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
}

const values = randomArray(10);
const tree = new Tree(values);
console.log("Random values:", values);
console.log("\n✅ Initial tree created.");

window.tree = tree;
