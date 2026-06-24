class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
class BST {
  constructor() {
    this.root = null;
  }
  //insert
  insert(value) {
    const steps = [];
    const newNode = new BSTNode(value);
    if (!this.root) {
      this.root = newNode;
      steps.push({
        highlightValues: [value],
        action: "inserted",
        message: `${value} inserted as root`,
      });
      return steps;
    }
    let current = this.root;
    while (true) {
      steps.push({
        highlightValues: [current.value],
        action: "comparing",
        message: `Comparing ${value} with ${current.value}`,
      });
      if (value === current.value) {
        steps.push({
          highlightValues: [current.value],
          action: "duplicate",
          message: `${value} already exists — duplicates not allowed`,
        });
        return steps;
      }
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          steps.push({
            highlightValues: [value],
            action: "inserted",
            message: `${value} inserted as left child of ${current.value}`,
          });
          return steps;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          steps.push({
            highlightValues: [value],
            action: "inserted",
            message: `${value} inserted as right child of ${current.value}`,
          });
          return steps;
        }
        current = current.right;
      }
    }
  }
  //search
  search(value) {
    const steps = [];
    if (!this.root) {
      steps.push({
        highlightValues: [],
        action: "notfound",
        message: `${value} not found in tree`,
      });
      return steps;
    }
    let current = this.root;
    while (current) {
      steps.push({
        highlightValues: [current.value],
        action: "comparing",
        message: `Comparing ${value} with ${current.value}`,
      });

      if (value === current.value) {
        steps.push({
          highlightValues: [current.value],
          action: "found",
          message: `Found ${value}!`,
        });
        return steps;
      }
      current = value < current.value ? current.left : current.right;
    }
    steps.push({
      highlightValues: [],
      action: "notfound",
      message: `${value} not found in tree`,
    });
    return steps;
  }
  //delete
  delete(value) {
    const steps = [];
    if (!this.root) {
      steps.push({
        highlightValues: [],
        action: "notfound",
        message: `${value} not found`,
      });
      return steps;
    }
    this.root = this._deleteNode(this.root, value, steps);
    return steps;
  }
  _deleteNode(node, value, steps) {
    if (!node) {
      steps.push({
        highlightValues: [],
        action: "notfound",
        message: `${value} not found`,
      });
      return null;
    }
    steps.push({
      highlightValues: [node.value],
      action: "comparing",
      message: `Looking at ${node.value}`,
    });
    if (value < node.value) {
      node.left = this._deleteNode(node.left, value, steps);
    } else if (value > node.value) {
      node.right = this._deleteNode(node.right, value, steps);
    } else {
      // Found the node to delete
      steps.push({
        highlightValues: [node.value],
        action: "deleting",
        message: `Deleting ${node.value}`,
      });

      if (!node.left && !node.right) return null; // leaf
      if (!node.left) return node.right; // one child right
      if (!node.right) return node.left; // one child left

      // Two children: replace with in-order successor (smallest in right subtree)
      let successor = node.right;
      while (successor.left) successor = successor.left;
      steps.push({
        highlightValues: [successor.value],
        action: "comparing",
        message: `In-order successor is ${successor.value}`,
      });
      node.value = successor.value;
      node.right = this._deleteNode(node.right, successor.value, steps);
    }
    return node;
  }
  // traversals
  inorder() {
    const result = [],
      steps = [];
    if (!this.root) return { result, steps };

    // Find the first node (leftmost)
    let firstNode = this.root;
    while (firstNode.left) firstNode = firstNode.left;
    steps.push({
      highlightValues: [firstNode.value],
      action: "visiting",
      message: `Starting from first node: ${firstNode.value}`,
    });

    const traverse = (node) => {
      if (!node) return;
      traverse(node.left);
      steps.push({
        highlightValues: [node.value],
        action: "visiting",
        message: `Path: ${result.join(" → ")} → ${node.value}`,
      });
      result.push(node.value);
      traverse(node.right);
    };
    traverse(this.root);
    return { result, steps };
  }

  preorder() {
    const result = [],
      steps = [];
    if (!this.root) return { result, steps };

    // First node is the root
    steps.push({
      highlightValues: [this.root.value],
      action: "visiting",
      message: `Starting from root: ${this.root.value}`,
    });

    const traverse = (node) => {
      if (!node) return;
      steps.push({
        highlightValues: [node.value],
        action: "visiting",
        message: `Path: ${result.join(" → ")} → ${node.value}`,
      });
      result.push(node.value);
      traverse(node.left);
      traverse(node.right);
    };
    traverse(this.root);
    return { result, steps };
  }

  postorder() {
    const result = [],
      steps = [];
    if (!this.root) return { result, steps };

    // Find the first node (leftmost leaf)
    let firstNode = this.root;
    while (firstNode.left || firstNode.right) {
      firstNode = firstNode.left || firstNode.right;
    }
    steps.push({
      highlightValues: [firstNode.value],
      action: "visiting",
      message: `Starting from first leaf: ${firstNode.value}`,
    });

    const traverse = (node) => {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      steps.push({
        highlightValues: [node.value],
        action: "visiting",
        message: `Path: ${result.join(" → ")} → ${node.value}`,
      });
      result.push(node.value);
    };
    traverse(this.root);
    return { result, steps };
  }

  levelorder() {
    const result = [],
      steps = [];
    if (!this.root) return { result, steps };

    // First node is the root
    steps.push({
      highlightValues: [this.root.value],
      action: "visiting",
      message: `Starting from root: ${this.root.value}`,
    });

    const queue = [this.root];
    while (queue.length) {
      const node = queue.shift();
      steps.push({
        highlightValues: [node.value],
        action: "visiting",
        message: `Path: ${result.join(" → ")} → ${node.value}`,
      });
      result.push(node.value);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    return { result, steps };
  }
  // Count total nodes in tree
  countNodes(node = this.root) {
    if (!node) return 0;
    return 1 + this.countNodes(node.left) + this.countNodes(node.right);
  }

  // Get maximum depth of tree
  getMaxDepth(node = this.root) {
    if (!node) return 0;
    return (
      1 + Math.max(this.getMaxDepth(node.left), this.getMaxDepth(node.right))
    );
  }

  // FLATTEN TREE (for layout computation)
  // Returns array of { value, x, y, parentValue } for SVG rendering
  getLayout(width = 800, height = 380) {
    const nodes = [];
    let nodeIndex = 0;
    const totalNodes = this.countNodes();
    const maxDepth = this.getMaxDepth();
    const padding = width * 0.05;
    const availableWidth = width - 2 * padding;

    // Calculate vertical spacing to fit all levels in height
    const verticalPadding = 50;
    const availableHeight = height - 2 * verticalPadding;
    const verticalSpacing = Math.max(
      40,
      availableHeight / Math.max(1, maxDepth),
    );

    const assign = (node, depth) => {
      if (!node) return;
      assign(node.left, depth + 1);
      const x =
        padding + (nodeIndex / Math.max(1, totalNodes - 1)) * availableWidth;
      const y = verticalPadding + depth * verticalSpacing;
      nodes.push({ value: node.value, x, y, parentValue: null });
      nodeIndex++;
      assign(node.right, depth + 1);
    };
    assign(this.root, 0);

    // Attach parent references for drawing edges
    const map = {};
    nodes.forEach((n) => (map[n.value] = n));
    const linkParent = (node, parent) => {
      if (!node) return;
      if (parent) map[node.value].parentValue = parent.value;
      linkParent(node.left, node);
      linkParent(node.right, node);
    };
    linkParent(this.root, null);
    return nodes;
  }
}
const bst = new BST();
