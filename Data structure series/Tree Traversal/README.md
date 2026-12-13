# Tree Traversal Practice

Complete the class methods in these JavaScript starters:

- [BFSExercise.js](BFS/BFSExercise.js): breadth first search.
- [DFSExercise.js](DFS/DFSExercise.js): depth first pre-order, post-order and in-order.

Each file is self-contained. The `Node` and `BinarySearchTree` constructors
provide the starting structure. Implement every TODO method, including
`insert`, `find` and `contains`, before running the commented examples.
After attempting the exercises, compare your work with the reference solutions:

- [BFS solution](BFS/Solutions/BFSExercise_solution.js)
- [DFS solution](DFS/Solutions/DFSExercise_solution.js)

## Separate solved DFS files

Each file below is self-contained and includes the same `Node` and
`BinarySearchTree` classes, completed `insert`, `find` and `contains` methods,
and one completed traversal method:

- [DFSPreOrder.js](DFS/DFSPreOrder.js): node, left, right. Includes detailed
  comments, a tree diagram, a step-by-step trace and extra preorder examples.
- [DFSInOrder.js](DFS/DFSInOrder.js): left, node, right.
- [DFSPostOrder.js](DFS/DFSPostOrder.js): left, right, node.

These files are ready to run. Each uses the same example tree so you can
compare the traversal results. An empty tree returns `[]`.

From the `Data structure series` directory, run:

```sh
node "Tree Traversal/DFS/DFSPreOrder.js"
node "Tree Traversal/DFS/DFSInOrder.js"
node "Tree Traversal/DFS/DFSPostOrder.js"
```

## Method requirements

Use finite numbers as values and preserve binary search tree ordering.

| Method | Required behavior |
| --- | --- |
| `insert(value)` | Insert the value and return this tree. Leave duplicates unchanged and return `undefined`. |
| `find(value)` | Return the matching `Node`, `false` for an empty tree, or `undefined` when missing. |
| `contains(value)` | Return whether the value exists. |
| `breadthFirstSearch()` | Return values level by level, left to right. |
| `DFSPreOrder()` | Return values in node, left, right order. |
| `DFSPostOrder()` | Return values in left, right, node order. |
| `DFSInOrder()` | Return values in left, node, right order. |

Traversals assume a non-empty tree. Return an array of values without
changing the tree. Repeated calls should return the same result.

## Exercise tree

Insert `15, 20, 10, 12, 1, 5, 50` in that order:

```text
        15
       /  \
      10   20
     /  \    \
    1   12    50
     \
      5
```

| Method | Expected result |
| --- | --- |
| `breadthFirstSearch()` | `[15, 10, 20, 1, 12, 50, 5]` |
| `DFSPreOrder()` | `[15, 10, 1, 5, 12, 20, 50]` |
| `DFSPostOrder()` | `[5, 1, 12, 10, 50, 20, 15]` |
| `DFSInOrder()` | `[1, 5, 10, 12, 15, 20, 50]` |

## Run

Use Node.js; no packages are needed. Once you have implemented the TODO
methods, remove the block comment around the example in each file.
Run these commands from the repository root:

```sh
node "Data structure series/Tree Traversal/BFS/BFSExercise.js"
node "Data structure series/Tree Traversal/DFS/DFSExercise.js"
```

Also try a single node, a tree with only left children, a tree with only
right children, duplicate inserts, and values that are not present.

For worked traversal examples, see
[Session 10 in the theory repository](https://github.com/Unlock-Her-Tech/She-Leads-Tech-Theory/tree/main/DataStructure-Series/Session-10%20-%20Tree%20Traversal).
