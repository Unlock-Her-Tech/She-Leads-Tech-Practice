/**
 * Remove a node from a binary search tree.
 *
 * Remove val and return a node containing the removed value, or undefined
 * if it is absent. Preserve the tree's ordering and update root when needed.
 * Assume all node values are distinct. For a node with two children, replace
 * its value with the smallest value in its right subtree.
 *
 * Hint: How does reconnecting the parent change with zero, one or two children?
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

  remove(val: number): TreeNode | undefined {
    // Write steps in plain English first.
    throw new Error("TODO: implement remove");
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
console.log(tree.remove(6)?.val); // 6 (two children)
console.log(tree.root?.left?.val); // 8
console.log(tree.remove(20)?.val); // 20 (leaf)
console.log(tree.remove(15)?.val); // 15 (one child)
console.log(tree.root?.right?.val); // 12
console.log(tree.remove(99)); // undefined

const single = new BinarySearchTree(new TreeNode(5));
console.log(single.remove(5)?.val); // 5 (root and only node)
console.log(single.root); // null
console.log(single.remove(5)); // undefined (empty tree)
*/
