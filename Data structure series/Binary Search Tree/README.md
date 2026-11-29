# Binary Search Tree

Work through the numbered TypeScript starters in order. Each file is a standalone exercise with its own `TreeNode` and `BinarySearchTree` classes. The requested methods are intentionally left for you to implement.

A tree has a `root`, which is `null` when empty. Each node stores a number in `val` and has `left` and `right` children. Assume all values are distinct: every value in a node's left subtree is smaller, and every value in its right subtree is larger.

| Order | Exercise | TypeScript starter | Reference solution |
| --- | --- | --- | --- |
| 1 | Find a node | [1-find.ts](./1-find.ts) | [Solution](./Solutions/1-find.ts) |
| 2 | Remove a node | [2-remove.ts](./2-remove.ts) | [Solution](./Solutions/2-remove.ts) |
| 3 | Find the second largest value | [3-findSecondLargest.ts](./3-findSecondLargest.ts) | [Solution](./Solutions/3-findSecondLargest.ts) |

After attempting each exercise, review the matching file in [Solutions](./Solutions/). Each solution explains its approach and complexity and includes a commented example. Run solution files with the same command as the starters, adding `Solutions/` before the filename.

## 1. Find

Implement `find(val: number): TreeNode | undefined`. Return the node containing `val`, or `undefined` if it is absent. Leave the tree unchanged.

For a tree containing `10, 6, 15, 3, 8, 12, 20`, `find(8)` returns the node whose `val` is `8`, and `find(99)` returns `undefined`.

Check an empty tree, the root, values in both subtrees, and a missing value.

## 2. Remove

Implement `remove(val: number): TreeNode | undefined`. Remove the node containing `val` and return a node containing the removed value. Return `undefined` and leave the tree unchanged if the value is absent.

Keep the remaining values in a valid binary search tree. Update `this.root` when needed. Handle a leaf, a node with one child, and a node with two children. When removing a node with two children, use the smallest value in its right subtree as its replacement.

For a tree containing `10, 6, 15, 3, 8, 12, 20`, `remove(6)` returns a node whose `val` is `6`; the remaining values in sorted order are `3, 8, 10, 12, 15, 20`.

Check an empty tree, a missing value, every child-count case, removal of the root, and removal of the only node. For two children, try a replacement that is the immediate right child and one deeper in the right subtree.

## 3. Find Second Largest

Implement `findSecondLargest(): number | undefined`. Return the second largest value, or `undefined` if the tree contains fewer than two nodes. Leave the tree unchanged.

For a tree containing `10, 6, 15, 3, 8, 12, 20`, `findSecondLargest()` returns `15`. If the largest node has a left subtree, the answer may be inside that subtree.

Check an empty tree, one node, two nodes, a tree with only left children, a tree with only right children, and a largest node with a left subtree.

## Practice and run

Write your steps in plain English before coding. Trace an example by hand, check the boundary cases, and explain time and space complexity in terms of tree height. Consider both balanced and skewed trees.

Each starter includes a tree you can build locally without implementing insertion. After implementing the method, uncomment its example and run it from the repository root:

```sh
node "Data structure series/Binary Search Tree/1-find.ts"
```

Replace the filename to run the other exercises. See [how to run TypeScript locally](../../README.md#run-typescript-locally) for setup and console output.
