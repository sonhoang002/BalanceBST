import Node from "./node";
import Sorted from "./sort";
import RemoveDup from "./removeDup";

export default class Tree {
  constructor(array) {
    this.array = new RemoveDup(new Sorted(array).array).array;
    this.root = this.buildTree(this.array);
    this.prettyPrint(this.root);
  }

  buildTree(array) {
    if (array === null) {
      return;
    }

    return this.createBTS(array, 0, array.length - 1);
  }

  createBTS(array, start, end) {
    if (start > end) {
      return null;
    }

    let mid = Math.floor((start + end) / 2);

    const root = new Node(array[mid]);

    root.left = this.createBTS(array, start, mid - 1);
    root.right = this.createBTS(array, mid + 1, end);

    return root;
  }

  insert(value) {
    const tmp = new Node(value);

    if (this.root === null) {
      return tmp;
    }

    let curr = this.root;
    while (curr !== null) {
      if (value < curr.value && curr.left !== null) {
        curr = curr.left;
      } else if (value > curr.value && curr.right !== null) {
        curr = curr.right;
      } else {
        break;
      }
    }

    if (curr.value > value) {
      curr.left = tmp;
    } else {
      curr.right = tmp;
    }

    this.prettyPrint(this.root);

    return this.root;
  }

  deleteItem(value) {
    this.root = this.delNode(this.root, value);
    this.prettyPrint(this.root);
  }

  delNode(root, value) {
    if (root === null) {
      return root;
    }

    if (root.value > value) {
      root.left = this.delNode(root.left, value);
    } else if (root.value < value) {
      root.right = this.delNode(root.right, value);
    } else {
      if (root.left === null) {
        return root.right;
      }
      if (root.right === null) {
        return root.left;
      }

      const min = this.getMin(root);
      root.value = min.value;
      root.right = this.delNode(root.right, min.value);
    }

    return root;
  }

  getMin(root) {
    root = root.right;
    while (root !== null && root.left !== null) {
      root = root.left;
    }
    return root;
  }

  find(value) {
    let curr = this.root;

    while (curr.value !== value) {
      if (curr.value < value && curr.right !== null) {
        curr = curr.right;
      } else if (curr.value > value && curr.left !== null) {
        curr = curr.left;
      } else {
        return null;
      }
    }

    return curr;
  }

  // levelOrderForEach(callback) {
  //   if (typeof callback !== "function") {
  //     throw new Error("A callback function is required.");
  //   }

  //   if (this.root === null) {
  //     return;
  //   }

  //   let queue = new Array();
  //   queue.push(this.root);

  //   while (queue.length > 0) {
  //     const tmp = queue.shift();

  //     callback(tmp);

  //     if (tmp.left !== null) {
  //       queue.push(tmp.left);
  //     }
  //     if (tmp.right !== null) {
  //       queue.push(tmp.right);
  //     }
  //   }
  // }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    if (this.root === null) {
      return;
    }

    const traverseLevel = (nodes) => {
      if (nodes.length === 0) {
        return;
      }

      const nextLevel = new Array();

      for (const node of nodes) {
        callback(node);
        if (node.left !== null) {
          nextLevel.push(node.left);
        }
        if (node.right !== null) {
          nextLevel.push(node.right);
        }
      }

      traverseLevel(nextLevel);
    };

    traverseLevel([this.root]);
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    const traverseLevel = (node) => {
      if (node === null) {
        return;
      }

      traverseLevel(node.left);
      callback(node.value);
      traverseLevel(node.right);
    };

    traverseLevel(this.root);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    const traverseLevel = (node) => {
      if (node === null) {
        return;
      }

      callback(node.value);
      traverseLevel(node.left);
      traverseLevel(node.right);
    };

    traverseLevel(this.root);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    const traverseLevel = (node) => {
      if (node === null) {
        return;
      }

      traverseLevel(node.left);
      traverseLevel(node.right);
      callback(node.value);
    };

    traverseLevel(this.root);
  }

  height(value) {
    const curr = this.find(value);

    if (curr === null) {
      return null;
    }

    const findHeight = (node) => {
      if (node === null) {
        return -1;
      }

      return 1 + Math.max(findHeight(node.left), findHeight(node.right));
    };

    return findHeight(curr);
  }

  depth(value) {
    if (this.find(value) === null) {
      return null;
    }

    const findDepth = (node) => {
      if (node.value === value) {
        return 0;
      }

      if (node.value < value) {
        return 1 + findDepth(node.right);
      } else if (node.value > value) {
        return 1 + findDepth(node.left);
      }
    };

    return findDepth(this.root);
  }

  isBalanced() {
    const curr = this.root;
    return this.checkBalance(curr);
  }

  checkBalance(node) {
    if (node === null) {
      return true;
    }

    if (
      Math.abs(this.deepestLevel(node.left) - this.deepestLevel(node.right)) > 1
    ) {
      return false;
    }

    return this.checkBalance(node.left) && this.checkBalance(node.right);
  }

  deepestLevel(node) {
    if (node === null) {
      return -1;
    }

    return (
      1 + Math.max(this.deepestLevel(node.left), this.deepestLevel(node.right))
    );
  }

  rebalance() {
    const newArray = new Array();
    this.inOrderForEach((node) => newArray.push(node));
    this.array = newArray;
    this.root = this.buildTree(this.array);
    this.prettyPrint(this.root);
  }

  prettyPrint = (node, prefix = "", isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  };
}
