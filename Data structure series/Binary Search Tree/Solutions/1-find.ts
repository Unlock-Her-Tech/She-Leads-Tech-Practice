/**
 * Compare the target with the current node and follow only the subtree
 * that could contain it. Reaching null means the target is absent.
 * Time O(h) and extra space O(1), where h is the tree height.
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
    let current = this.root;
    while (current !== null) {
      if (val === current.val) return current;
      current = val < current.val ? current.left : current.right;
    }
    return undefined;
  }
}

// Uncomment the example and run this file to see the output.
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
