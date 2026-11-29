/**
 * Find the second largest value in a binary search tree.
 *
 * Return the second largest value, or undefined if there are fewer than
 * two nodes. Assume all node values are distinct. Leave the tree unchanged.
 *
 * Hint: If the largest node has a left subtree, where is the next largest value?
 */
export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val: number, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

export class BinarySearchTree {
  root: TreeNode | null;

  constructor(root: TreeNode | null = null) {
    this.root = root;
  }

  findSecondLargest(): number | undefined {
    // Write steps in plain English first.
    throw new Error("TODO: implement findSecondLargest");
  }
}

// Remove the block comment after implementing the starter to run this example.
/*
const tree = new BinarySearchTree(
  new TreeNode(10,
    new TreeNode(6, new TreeNode(3), new TreeNode(8)),
    new TreeNode(15, new TreeNode(12), new TreeNode(20)),
  ),
);
console.log(tree.findSecondLargest()); // 15

const largestHasLeft = new BinarySearchTree(
  new TreeNode(10, null, new TreeNode(20, new TreeNode(15, null, new TreeNode(18)))),
);
console.log(largestHasLeft.findSecondLargest()); // 18
console.log(new BinarySearchTree(new TreeNode(5)).findSecondLargest()); // undefined
console.log(new BinarySearchTree().findSecondLargest()); // undefined
*/
