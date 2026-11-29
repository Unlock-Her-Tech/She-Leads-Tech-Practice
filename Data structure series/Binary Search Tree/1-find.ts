/**
 * Find a node in a binary search tree.
 *
 * Return the node containing val, or undefined if the value is absent.
 * Assume all node values are distinct. Leave the tree unchanged.
 *
 * Hint: Which subtree could contain the value after comparing it with a node?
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

  find(val: number): TreeNode | undefined {
    // Write steps in plain English first.
    throw new Error("TODO: implement find");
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
console.log(tree.find(8)?.val); // 8
console.log(tree.find(10) === tree.root); // true
console.log(tree.find(99)); // undefined
console.log(new BinarySearchTree().find(1)); // undefined
*/
