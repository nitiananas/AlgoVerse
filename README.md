bst.js Explanation 
1. BSTNode Constructor
The BSTNode constructor creates a single node of the Binary Search Tree. Every node stores a value and two references: left and right, which initially point to null because the node has no children when it is first created. As more values are inserted into the tree, these references are updated to connect the node with its left and right children. This constructor acts as the basic building block of the entire BST.

2. BST Constructor
The BST constructor initializes an empty Binary Search Tree by setting its root property to null. The root represents the topmost node of the tree. When the first value is inserted, this root is replaced with a new BSTNode. Every insertion, search, deletion, and traversal operation begins from this root node.

3. insert(value)
The insert() function adds a new value to the Binary Search Tree while maintaining the BST property, where smaller values are stored in the left subtree and larger values are stored in the right subtree. It begins by checking whether the tree is empty. If it is, the new node becomes the root. Otherwise, it repeatedly compares the value with the current node and moves either left or right until it finds an empty position where the new node can be inserted. Throughout this process, it records visualization steps such as comparisons, successful insertion, or duplicate detection, allowing the visualizer to animate every stage of the insertion process.

4. search(value)
The search() function looks for a specific value in the Binary Search Tree. Starting from the root, it compares the target value with the current node. If the value matches, the search is successful. If the value is smaller, it continues searching in the left subtree; otherwise, it moves to the right subtree. This process continues until the value is found or there are no more nodes to visit. Every comparison and the final result are stored as visualization steps so that the search path can be animated.

5. delete(value)
The delete() function serves as the public interface for removing a node from the tree. It creates an empty steps array to store visualization information and calls the helper function _deleteNode() to perform the actual deletion. After the recursive deletion process finishes, it updates the tree's root (if necessary) and returns the recorded steps for animation.

6. _deleteNode(node, value, steps)
The _deleteNode() function performs the actual recursive deletion of a node from the Binary Search Tree. It first searches for the target node by recursively moving left or right based on comparisons. Once the node is found, it handles three deletion cases: deleting a leaf node, deleting a node with one child, and deleting a node with two children. In the third case, it replaces the node's value with its inorder successor (the smallest value in the right subtree) and then recursively deletes that successor. Every comparison, deletion, and replacement is stored in the steps array so the deletion process can be visualized step by step.

7. inorder()
The inorder() function performs an inorder traversal using recursion. It first visits the left subtree, then the current node, and finally the right subtree. Because of the Binary Search Tree property, this traversal always returns the node values in ascending sorted order. As each node is visited, it is added to both the traversal result and the visualization steps so that the visiting sequence can be animated.

8. preorder()
The preorder() function performs a preorder traversal of the tree. It visits the current node first, followed by the left subtree and then the right subtree. This traversal is commonly used when creating a copy of the tree or generating prefix expressions. Every visited node is recorded in both the traversal result and the visualization steps for animation purposes.

9. postorder()
The postorder() function performs a postorder traversal using recursion. It first visits the left subtree, then the right subtree, and finally the current node. This traversal is useful when deleting an entire tree because child nodes are processed before their parent. As each node is visited, it is recorded in the traversal result and the visualization steps to display the traversal order.

10. levelorder()
The levelorder() function performs a breadth-first traversal of the tree using a queue. Starting from the root, it visits all nodes level by level from left to right. Each visited node is removed from the front of the queue, added to the traversal result, and its children are inserted into the queue for future processing. The function records every visited node in the visualization steps, making it suitable for animating level-order traversal.

11. getLayout(width, height)
The getLayout() function calculates the screen position of every node so that the Binary Search Tree can be displayed visually. It recursively assigns an (x, y) coordinate to each node based on its depth and the horizontal space available to its subtree. The root is placed at the center, while each subtree is given half of the remaining horizontal space, ensuring that nodes are evenly distributed without overlapping. After computing the positions, the function performs another traversal to record each node's parent, allowing edges to be drawn between parents and children. Finally, it returns an array containing every node's value, coordinates, and parent information, which is used by the SVG visualizer to render the complete tree.