/**
 * Find the node and its parent. Reconnect a leaf or one-child node directly.
 * For two children, move the smallest node in the right subtree into the
 * removed node's place, reconnecting the successor's right child if needed.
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

  remove(val: number): TreeNode | undefined {
    let parent: TreeNode | null = null;
    let current = this.root;
    while (current !== null && current.val !== val) {
      parent = current;
      current = val < current.val ? current.left : current.right;
    }
    if (current === null) return undefined;

    let replacement: TreeNode | null;
    if (current.left !== null && current.right !== null) {
      // The successor is the smallest node in the right subtree.
      let successorParent = current;
      let successor = current.right;
      while (successor.left !== null) {
        successorParent = successor;
        successor = successor.left;
      }
      if (successorParent !== current) {
        successorParent.left = successor.right;
        successor.right = current.right;
      }
      successor.left = current.left;
      replacement = successor;
    } else {
      replacement = current.left ?? current.right;
    }

    if (parent === null) this.root = replacement;
    else if (parent.left === current) parent.left = replacement;
    else parent.right = replacement;

    // Return the original removed node, detached from the remaining tree.
    current.left = null;
    current.right = null;
    return current;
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
