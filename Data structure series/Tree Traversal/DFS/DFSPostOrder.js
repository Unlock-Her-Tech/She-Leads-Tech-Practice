// Solved DFS postorder: left subtree, right subtree, node.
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

        if (this.root === null) {
            this.root = newNode;
            return this;
        }

        let current = this.root;

        while (true) {
            if (value === current.value) return undefined;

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
        return Boolean(this.find(value));
    }

    DFSPostOrder() {
        const values = [];

        function traverse(node) {
            if (node === null) return;

            traverse(node.left);
            traverse(node.right);
            values.push(node.value);
        }

        traverse(this.root);
        return values;
    }
}

const tree = new BinarySearchTree();
tree.insert(15);
tree.insert(20);
tree.insert(10);
tree.insert(12);
tree.insert(1);
tree.insert(5);
tree.insert(50);

console.log(tree.DFSPostOrder()); // [5, 1, 12, 10, 50, 20, 15]
