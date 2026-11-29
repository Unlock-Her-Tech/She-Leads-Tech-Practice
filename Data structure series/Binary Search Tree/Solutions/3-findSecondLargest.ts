/**
 * Follow right children to find the largest node, remembering its parent.
 * If the largest has a left subtree, return that subtree's largest value;
 * otherwise return the parent's value. With fewer than two nodes, return undefined.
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

  findSecondLargest(): number | undefined {
    let current = this.root;
    if (current === null) return undefined;

    let parent: TreeNode | null = null;
    while (current.right !== null) {
      parent = current;
      current = current.right;
    }
    if (current.left !== null) {
      // The maximum of the largest node's left subtree comes next.
      current = current.left;
      while (current.right !== null) current = current.right;
      return current.val;
    }
    return parent?.val;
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
console.log(tree.findSecondLargest()); // 15

const largestHasLeft = new BinarySearchTree(
  new TreeNode(10, null, new TreeNode(20, new TreeNode(15, null, new TreeNode(18)))),
);
console.log(largestHasLeft.findSecondLargest()); // 18
console.log(new BinarySearchTree(new TreeNode(5)).findSecondLargest()); // undefined
console.log(new BinarySearchTree().findSecondLargest()); // undefined
*/
