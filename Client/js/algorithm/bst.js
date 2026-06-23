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
  delete(value){
    
  }
}