// Solved DFS preorder: visit the node, then its left subtree, then its right subtree.
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    // Insert a finite number; return this tree, or undefined for a duplicate.
    insert(value) {
        const newNode = new Node(value);

        // The first inserted node becomes the root.
        if (this.root === null) {
            this.root = newNode;
            return this;
        }

        let current = this.root;

        while (true) {
            if (value === current.value) return undefined;

            // Smaller values belong on the left; larger values on the right.
            if (value < current.value) {
                if (current.left === null) {
                    current.left = newNode;
                    return this;
                }
                current = current.left;
            } else {
                if (current.right === null) {
                    current.right = newNode;
                    return this;
                }
                current = current.right;
            }
        }
    }

    // Return the matching Node, false for an empty tree, or undefined if missing.
    find(value) {
        if (this.root === null) return false;

        let current = this.root;

        while (current !== null) {
            if (value === current.value) return current;

            if (value < current.value) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        return undefined;
    }

    // Return true when the value exists, otherwise false.
    contains(value) {
        // A found Node becomes true; false and undefined become false.
        return Boolean(this.find(value));
    }

    DFSPreOrder() {
        // Every traversal gets a fresh array, so repeated calls do not mix results.
        const values = [];

        function traverse(node) {
            // Base case: an empty child has nothing to visit.
            // This ends only this call; the previous call resumes where it paused.
            if (node === null) return;

            // 1. NODE: record the current value BEFORE exploring either child.
            // Example: at the root, values becomes [15].
            values.push(node.value);

            // 2. LEFT: finish the entire left subtree before moving right.
            // From 15, this visits 10, 1, 5 and 12.
            traverse(node.left);

            // 3. RIGHT: start this only after the left call has finished.
            // Back at 15, this visits 20 and 50.
            traverse(node.right);
        }

        // Start from the root. If it is null, the result stays [].
        traverse(this.root);
        return values;
    }
}

/*
Insert 15, 20, 10, 12, 1, 5, 50 to build this binary search tree:

        15
       /  \
      10   20
     /  \    \
    1   12    50
     \
      5

Insertion example: 5 < 15, then 5 < 10, then 5 > 1.
So insert(5) attaches a new node as the right child of 1.

Preorder walkthrough (NODE -> LEFT -> RIGHT):
1. Visit 15:                         [15]
2. Go left and visit 10:             [15, 10]
3. Go left again and visit 1:        [15, 10, 1]
4. 1 has no left child; go right to 5: [15, 10, 1, 5]
5. Return to 10; visit its right 12: [15, 10, 1, 5, 12]
6. Return to 15; visit its right 20: [15, 10, 1, 5, 12, 20]
7. 20 has no left child; visit 50:   [15, 10, 1, 5, 12, 20, 50]

Returning to a node does not add it again: its push already happened.
"Pre" means the node is recorded BEFORE its children.
DFS goes as deep as possible along a branch before returning to explore another.

For n nodes and tree height h: O(n) time, O(h) recursion space,
plus O(n) space for the returned array.
*/
const tree = new BinarySearchTree();
tree.insert(15);
tree.insert(20);
tree.insert(10);
tree.insert(12);
tree.insert(1);
tree.insert(5);
tree.insert(50);

console.log(tree.DFSPreOrder()); // [15, 10, 1, 5, 12, 20, 50]

// More preorder examples:
const emptyTree = new BinarySearchTree();
console.log(emptyTree.DFSPreOrder()); // []

const smallTree = new BinarySearchTree();
smallTree.insert(10).insert(5).insert(15);
console.log(smallTree.DFSPreOrder()); // [10, 5, 15]

// find returns the matching Node; contains returns true or false.
console.log(tree.find(12).value); // 12
console.log(tree.contains(50)); // true
console.log(tree.contains(99)); // false
